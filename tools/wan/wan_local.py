# -*- coding: utf-8 -*-
"""wan_local.py — 로컬 ComfyUI(Wan 2.2)로 짧은 영상 만들기

  python wan_local.py jobs.jsonl --dry-run          # 실행할 목록만 보기
  python wan_local.py jobs.jsonl --limit 1          # 첫 영상 1개만
  python wan_local.py jobs.jsonl                    # 5B 줄 전부
  python wan_local.py jobs.jsonl --engine 14b       # 14B 줄 전부(2단계)
  python wan_local.py --text "..." --image start\\a.png --name test1

엔진
  5b  : Wan2.2 TI2V-5B. 글만(T2V)·첫 그림(I2V) 둘 다. 24fps, 기본 121프레임(약 5초), 20단계
  14b : Wan2.2 I2V-A14B fp8 + 4단계 가속 LoRA. 첫 그림 필수. 16fps, 기본 81프레임(약 5초)

추가 설치 없음(파이썬 표준 라이브러리만). 서버는 기본 http://127.0.0.1:8190
"""
import argparse, csv, json, os, random, sys, time, uuid, urllib.request, urllib.parse, urllib.error, zipfile, datetime

HERE = os.path.dirname(os.path.abspath(__file__))

MODELS = {
    "5b": {
        "diffusion_models": ["wan2.2_ti2v_5B_fp16.safetensors"],
        "text_encoders": ["umt5_xxl_fp8_e4m3fn_scaled.safetensors"],
        "vae": ["wan2.2_vae.safetensors"],
    },
    "14b": {
        "diffusion_models": ["wan2.2_i2v_high_noise_14B_fp8_scaled.safetensors",
                             "wan2.2_i2v_low_noise_14B_fp8_scaled.safetensors"],
        "text_encoders": ["umt5_xxl_fp8_e4m3fn_scaled.safetensors"],
        "vae": ["wan_2.1_vae.safetensors"],
        "loras": ["wan2.2_i2v_lightx2v_4steps_lora_v1_high_noise.safetensors",
                  "wan2.2_i2v_lightx2v_4steps_lora_v1_low_noise.safetensors"],
    },
}
NODES = {
    "5b": ["UNETLoader", "CLIPLoader", "VAELoader", "ModelSamplingSD3", "CLIPTextEncode", "LoadImage",
           "Wan22ImageToVideoLatent", "KSampler", "VAEDecode", "CreateVideo", "SaveVideo"],
    "14b": ["UNETLoader", "CLIPLoader", "VAELoader", "LoraLoaderModelOnly", "ModelSamplingSD3", "CLIPTextEncode",
            "LoadImage", "WanImageToVideo", "KSamplerAdvanced", "VAEDecode", "CreateVideo", "SaveVideo"],
}
DEFAULTS = {"5b": dict(frames=121, fps=24, steps=20, cfg=5.0, shift=8.0, sampler="uni_pc"),
            "14b": dict(frames=81, fps=16, steps=4, cfg=1.0, shift=5.0, sampler="euler")}

# 공통 수위 기준(영상판) — 모든 프롬프트 끝에 붙인다
RATING = (" All characters are adults (women in their twenties unless stated) with adult faces and adult "
          "proportions of about 7 heads tall; never childlike. Broadcast-safe, general TV level: natural adult "
          "body shapes and fitted everyday clothing are fine; no nudity, no underwear or lingerie, no see-through "
          "clothing, nothing explicit. No school uniforms. Not resembling any real person or famous character; "
          "no text, letters, numbers, subtitles or logos anywhere in the video.")
NEG = ("text, subtitles, watermark, logo, letters, extra fingers, fused fingers, deformed hands, distorted face, "
       "face morphing, identity change, flickering, jitter, static frame, blurry, low quality, extra people, "
       "duplicate character, childlike, nudity, underwear, school uniform, "
       "色调艳丽，过曝，静态，细节模糊不清，字幕，风格，作品，画作，画面，静止，整体发灰，最差质量，低质量，JPEG压缩残留，"
       "丑陋的，残缺的，多余的手指，画得不好的手部，画得不好的脸部，畸形的，毁容的，形态畸形的肢体，手指融合，静止不动的画面，"
       "杂乱的背景，三条腿，背景人很多，倒着走")


def api(server, path, data=None, raw=None, headers=None, timeout=60):
    url = server + path
    if data is not None:
        raw = json.dumps(data).encode("utf-8")
        headers = {"Content-Type": "application/json"}
    req = urllib.request.Request(url, data=raw, headers=headers or {})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        body = r.read()
    try:
        return json.loads(body.decode("utf-8"))
    except Exception:
        return body


def upload(server, path):
    name = os.path.basename(path)
    bnd = "----wan" + uuid.uuid4().hex
    with open(path, "rb") as f:
        img = f.read()
    parts = [
        ("--%s\r\nContent-Disposition: form-data; name=\"image\"; filename=\"%s\"\r\n"
         "Content-Type: application/octet-stream\r\n\r\n" % (bnd, name)).encode("utf-8"), img,
        ("\r\n--%s\r\nContent-Disposition: form-data; name=\"overwrite\"\r\n\r\ntrue"
         "\r\n--%s--\r\n" % (bnd, bnd)).encode("utf-8")]
    res = api(server, "/upload/image", raw=b"".join(parts),
              headers={"Content-Type": "multipart/form-data; boundary=" + bnd})
    return (res.get("subfolder") + "/" if res.get("subfolder") else "") + res["name"]


def check_ready(server, engine):
    try:
        info = api(server, "/object_info", timeout=30)
    except Exception:
        sys.exit("ComfyUI에 연결할 수 없습니다: %s\n→ 창 1에서 ComfyUI_wan을 켜 주세요(포트 8190)." % server)
    miss = [n for n in NODES[engine] if n not in info]
    if miss:
        sys.exit("노드가 없습니다: %s\n→ ComfyUI가 너무 옛 판입니다. ComfyUI_wan 폴더에서 git pull 후 다시 켜 주세요." % ", ".join(miss))
    bad = []
    for folder, files in MODELS[engine].items():
        try:
            have = api(server, "/models/" + folder)
        except Exception:
            have = None
        if isinstance(have, list):
            for f in files:
                if f not in have:
                    bad.append("ComfyUI_wan\\models\\%s\\%s" % (folder, f))
    if bad:
        sys.exit("파일이 없습니다:\n  " + "\n  ".join(bad) + "\n→ 설치 안내 3단계로 받은 뒤 ComfyUI를 껐다 켜 주세요.")


def wf_5b(j, seed, img_name, o):
    w, h = j["w"], j["h"]
    g = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": MODELS["5b"]["diffusion_models"][0], "weight_dtype": "default"}},
        "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": MODELS["5b"]["text_encoders"][0], "type": "wan"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": MODELS["5b"]["vae"][0]}},
        "4": {"class_type": "ModelSamplingSD3", "inputs": {"model": ["1", 0], "shift": o["shift"]}},
        "5": {"class_type": "CLIPTextEncode", "inputs": {"text": j["prompt"], "clip": ["2", 0]}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": j["negative"], "clip": ["2", 0]}},
        "8": {"class_type": "Wan22ImageToVideoLatent", "inputs": {"vae": ["3", 0], "width": w, "height": h,
                                                                  "length": o["frames"], "batch_size": 1}},
        "9": {"class_type": "KSampler", "inputs": {"model": ["4", 0], "positive": ["5", 0], "negative": ["6", 0],
                                                   "latent_image": ["8", 0], "seed": seed, "steps": o["steps"],
                                                   "cfg": o["cfg"], "sampler_name": o["sampler"],
                                                   "scheduler": "simple", "denoise": 1.0}},
        "10": {"class_type": "VAEDecode", "inputs": {"samples": ["9", 0], "vae": ["3", 0]}},
        "11": {"class_type": "CreateVideo", "inputs": {"images": ["10", 0], "fps": o["fps"]}},
        "12": {"class_type": "SaveVideo", "inputs": {"video": ["11", 0], "filename_prefix": "wan/" + j["out"],
                                                     "format": "auto", "codec": "auto"}},
    }
    if img_name:
        g["7"] = {"class_type": "LoadImage", "inputs": {"image": img_name}}
        g["8"]["inputs"]["start_image"] = ["7", 0]
    return g


def wf_14b(j, seed, img_name, o):
    w, h = j["w"], j["h"]
    half = max(1, o["steps"] // 2)
    M = MODELS["14b"]
    return {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": M["diffusion_models"][0], "weight_dtype": "default"}},
        "2": {"class_type": "UNETLoader", "inputs": {"unet_name": M["diffusion_models"][1], "weight_dtype": "default"}},
        "3": {"class_type": "LoraLoaderModelOnly", "inputs": {"model": ["1", 0], "lora_name": M["loras"][0], "strength_model": 1.0}},
        "4": {"class_type": "LoraLoaderModelOnly", "inputs": {"model": ["2", 0], "lora_name": M["loras"][1], "strength_model": 1.0}},
        "5": {"class_type": "ModelSamplingSD3", "inputs": {"model": ["3", 0], "shift": o["shift"]}},
        "6": {"class_type": "ModelSamplingSD3", "inputs": {"model": ["4", 0], "shift": o["shift"]}},
        "7": {"class_type": "CLIPLoader", "inputs": {"clip_name": M["text_encoders"][0], "type": "wan"}},
        "8": {"class_type": "VAELoader", "inputs": {"vae_name": M["vae"][0]}},
        "9": {"class_type": "CLIPTextEncode", "inputs": {"text": j["prompt"], "clip": ["7", 0]}},
        "10": {"class_type": "CLIPTextEncode", "inputs": {"text": j["negative"], "clip": ["7", 0]}},
        "11": {"class_type": "LoadImage", "inputs": {"image": img_name}},
        "12": {"class_type": "WanImageToVideo", "inputs": {"positive": ["9", 0], "negative": ["10", 0], "vae": ["8", 0],
                                                           "width": w, "height": h, "length": o["frames"],
                                                           "batch_size": 1, "start_image": ["11", 0]}},
        "13": {"class_type": "KSamplerAdvanced", "inputs": {
            "model": ["5", 0], "add_noise": "enable", "noise_seed": seed, "steps": o["steps"], "cfg": o["cfg"],
            "sampler_name": o["sampler"], "scheduler": "simple", "positive": ["12", 0], "negative": ["12", 1],
            "latent_image": ["12", 2], "start_at_step": 0, "end_at_step": half, "return_with_leftover_noise": "enable"}},
        "14": {"class_type": "KSamplerAdvanced", "inputs": {
            "model": ["6", 0], "add_noise": "disable", "noise_seed": 0, "steps": o["steps"], "cfg": o["cfg"],
            "sampler_name": o["sampler"], "scheduler": "simple", "positive": ["12", 0], "negative": ["12", 1],
            "latent_image": ["13", 0], "start_at_step": half, "end_at_step": 10000, "return_with_leftover_noise": "disable"}},
        "15": {"class_type": "VAEDecode", "inputs": {"samples": ["14", 0], "vae": ["8", 0]}},
        "16": {"class_type": "CreateVideo", "inputs": {"images": ["15", 0], "fps": o["fps"]}},
        "17": {"class_type": "SaveVideo", "inputs": {"video": ["16", 0], "filename_prefix": "wan/" + j["out"],
                                                     "format": "auto", "codec": "auto"}},
    }


def load_jobs(src):
    if src.lower().endswith(".zip"):
        d = os.path.splitext(src)[0] + "_run"
        with zipfile.ZipFile(src) as z:
            z.extractall(d)
        for root, _, files in os.walk(d):
            if "jobs.jsonl" in files:
                src = os.path.join(root, "jobs.jsonl")
                break
    elif os.path.isdir(src):
        src = os.path.join(src, "jobs.jsonl")
    base = os.path.dirname(os.path.abspath(src))
    jobs = []
    with open(src, encoding="utf-8-sig") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#"):
                j = json.loads(line)
                if j.get("image"):
                    j["image"] = os.path.join(base, j["image"])
                jobs.append(j)
    return jobs, base


def wait(server, pid, limit):
    t0 = time.time()
    while time.time() - t0 < limit:
        h = api(server, "/history/" + pid)
        if isinstance(h, dict) and pid in h:
            st = h[pid].get("status", {})
            if st.get("status_str") == "error":
                msgs = [m for m in st.get("messages", []) if m and m[0] == "execution_error"]
                raise RuntimeError(json.dumps(msgs[-1][1], ensure_ascii=False)[:600] if msgs else "실행 오류")
            files = []
            for out in h[pid].get("outputs", {}).values():
                for v in out.values():
                    if isinstance(v, list):
                        files += [x for x in v if isinstance(x, dict) and "filename" in x]
            if files or st.get("completed"):
                return files
        time.sleep(5)
    raise RuntimeError("시간 초과(%d분)" % (limit // 60))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("src", nargs="?", help="jobs.jsonl·폴더·zip")
    p.add_argument("--engine", default="5b", choices=["5b", "14b"])
    p.add_argument("--server", default="http://127.0.0.1:8190")
    p.add_argument("--text"); p.add_argument("--image"); p.add_argument("--name", default="test")
    p.add_argument("--size", help="예: 544x960 (32의 배수)")
    p.add_argument("--frames", type=int, help="4의 배수+1 (5b 121, 14b 81)")
    p.add_argument("--steps", type=int); p.add_argument("--cfg", type=float); p.add_argument("--shift", type=float)
    p.add_argument("--fps", type=int); p.add_argument("--seed", type=int)
    p.add_argument("--variants", type=int, default=1)
    p.add_argument("--limit", type=int, default=0, help="만들 영상 파일 수")
    p.add_argument("--only", help="key 앞부분")
    p.add_argument("--fast", action="store_true", help="시험용: 작은 크기·짧은 길이")
    p.add_argument("--out", default=None)
    p.add_argument("--dry-run", action="store_true")
    p.add_argument("--timeout", type=int, default=90, help="영상 1개 최대 대기(분)")
    a = p.parse_args()

    if a.text:
        jobs = [{"key": a.name, "engine": a.engine, "prompt": a.text, "image": a.image, "size": a.size or "544x960"}]
        base = os.getcwd()
    elif a.src:
        jobs, base = load_jobs(a.src)
    else:
        p.error("jobs.jsonl 또는 --text 가 필요합니다")
    jobs = [j for j in jobs if j.get("engine", "5b") == a.engine]
    if a.only:
        jobs = [j for j in jobs if j["key"].startswith(a.only)]
    if a.engine == "14b":
        for j in jobs:
            if not j.get("image"):
                sys.exit("14b는 첫 그림이 필요합니다: " + j["key"])

    o = dict(DEFAULTS[a.engine])
    for k in ("frames", "steps", "cfg", "shift", "fps"):
        if getattr(a, k) is not None:
            o[k] = getattr(a, k)
    if a.fast:
        o["frames"] = 49 if a.engine == "5b" else 33
    outdir = a.out or os.path.join(base, "out_" + a.engine)

    runs = []
    for j in jobs:
        size = a.size or j.get("size", "544x960")
        w, h = [int(x) for x in size.lower().split("x")]
        if a.fast:
            w, h = (w * 2 // 3) // 32 * 32, (h * 2 // 3) // 32 * 32
        for v in range(1, a.variants + 1):
            key = j["key"] + ("" if v == 1 else "__v%d" % v)
            if os.path.exists(os.path.join(outdir, key + ".mp4")):
                continue
            runs.append(dict(j, key=key, out=key, w=w, h=h,
                             prompt=j["prompt"].strip() + RATING,
                             negative=j.get("negative", NEG)))
    if a.limit:
        runs = runs[:a.limit]

    print("엔진 %s · %d개 · %d프레임 %dfps(약 %.1f초) · %d단계" % (a.engine, len(runs), o["frames"], o["fps"],
                                                           o["frames"] / o["fps"], o["steps"]))
    for r in runs:
        print("  %-28s %dx%d  %s" % (r["key"], r["w"], r["h"], "첫 그림 " + os.path.basename(r["image"]) if r.get("image") else "글만(T2V)"))
    if a.dry_run or not runs:
        return

    check_ready(a.server, a.engine)
    os.makedirs(outdir, exist_ok=True)
    logp = os.path.join(base, "log_%s.csv" % a.engine)
    new = not os.path.exists(logp)
    for i, r in enumerate(runs, 1):
        seed = a.seed if a.seed is not None else random.randint(1, 2**31 - 1)
        img = upload(a.server, r["image"]) if r.get("image") else None
        g = (wf_5b if a.engine == "5b" else wf_14b)(r, seed, img, o)
        t0 = time.time()
        print("[%d/%d] %s 시작 %s" % (i, len(runs), r["key"], datetime.datetime.now().strftime("%H:%M")), flush=True)
        status, saved = "ok", ""
        try:
            pid = api(a.server, "/prompt", {"prompt": g, "client_id": "wan_local"})["prompt_id"]
            files = wait(a.server, pid, a.timeout * 60)
            for k, f in enumerate(files):
                q = urllib.parse.urlencode({"filename": f["filename"], "subfolder": f.get("subfolder", ""), "type": f.get("type", "output")})
                ext = os.path.splitext(f["filename"])[1] or ".mp4"
                dst = os.path.join(outdir, r["key"] + ("" if k == 0 else "_%d" % k) + ext)
                with urllib.request.urlopen(a.server + "/view?" + q, timeout=300) as resp, open(dst, "wb") as fo:
                    fo.write(resp.read())
                saved = dst
        except urllib.error.HTTPError as e:
            status = "error: " + e.read().decode("utf-8", "replace")[:600]
        except Exception as e:
            status = "error: %s" % e
        sec = time.time() - t0
        print("     %s  %.0f초  %s" % (status if status != "ok" else "완료", sec, saved), flush=True)
        with open(logp, "a", newline="", encoding="utf-8-sig") as f:
            wr = csv.writer(f)
            if new:
                wr.writerow(["time", "key", "engine", "size", "frames", "fps", "steps", "seed", "sec", "status", "file"]); new = False
            wr.writerow([datetime.datetime.now().isoformat(timespec="seconds"), r["key"], a.engine, "%dx%d" % (r["w"], r["h"]),
                         o["frames"], o["fps"], o["steps"], seed, round(sec), status, saved])
        if "out of memory" in status.lower() or "outofmemory" in status.lower():
            print("  → 메모리 부족: --fast 또는 --size 480x832 로 다시 해 보세요.")


if __name__ == "__main__":
    main()
