# -*- coding: utf-8 -*-
"""make_videos.py — 회차마다 '실제로 보는 영상'을 코드로 만든다 (GPU 없이).

  python3 tools/make_videos.py            # video/epNN_*.mp4 전부
  python3 tools/make_videos.py ep05       # 이름이 ep05로 시작하는 것만

필요: numpy, opencv-python, ffmpeg. 캐릭터 그림은 assets/chars/*.webp(연구실 식구)를 쓴다.
모든 숫자는 예시값이다. 7·8회차의 실제 생성 영상은 로컬 Wan 2.2로 만들 예정(tools/wan/).
"""
import math, os, subprocess, sys
import numpy as np
import cv2

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "video")
W, H, FPS = 480, 270, 24
TEAL, NAVY, AMBER, SIA, MOA = (132, 143, 15), (95, 58, 31), (12, 89, 232), (108, 51, 214), (196, 61, 95)
rng = np.random.default_rng(7)


def sprite(name, size):
    im = cv2.imread(os.path.join(ROOT, "assets/chars", name + ".webp"), cv2.IMREAD_UNCHANGED)
    return cv2.resize(im, (size, size), interpolation=cv2.INTER_AREA)


def paste(frame, spr, x, y):
    h, w = spr.shape[:2]
    x, y = int(round(x)), int(round(y))
    x0, y0, x1, y1 = max(x, 0), max(y, 0), min(x + w, frame.shape[1]), min(y + h, frame.shape[0])
    if x1 <= x0 or y1 <= y0:
        return
    s = spr[y0 - y:y1 - y, x0 - x:x1 - x]
    a = s[:, :, 3:4].astype(np.float32) / 255.0
    roi = frame[y0:y1, x0:x1].astype(np.float32)
    frame[y0:y1, x0:x1] = (roi * (1 - a) + s[:, :, :3] * a).astype(np.uint8)


def blank(w=W, h=H, c=255):
    return np.full((h, w, 3), c, np.uint8)


class Writer:
    def __init__(self, name, w=W, h=H, fps=FPS):
        os.makedirs(OUT, exist_ok=True)
        self.path = os.path.join(OUT, name + ".mp4")
        self.name, self.n = name, 0
        self.p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", "%dx%d" % (w, h),
                                   "-r", str(fps), "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "26",
                                   "-pix_fmt", "yuv420p", "-movflags", "+faststart", self.path], stdin=subprocess.PIPE)

    def add(self, f):
        if self.n == 0 or self.n == 30:
            cv2.imwrite(os.path.join(OUT, self.name + ".jpg"), f, [cv2.IMWRITE_JPEG_QUALITY, 80])
        self.p.stdin.write(np.ascontiguousarray(f).tobytes()); self.n += 1

    def close(self):
        self.p.stdin.close(); self.p.wait()
        print("%-22s %3d프레임 %6.0fKB" % (self.name, self.n, os.path.getsize(self.path) / 1024))


def ease(kind, t):
    t = min(max(t, 0.0), 1.0)
    if kind == "back":       # 넘쳤다 돌아오기
        c1 = 1.70158; c3 = c1 + 1
        return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2
    if kind == "cubic":
        return 4 * t ** 3 if t < 0.5 else 1 - (-2 * t + 2) ** 3 / 2
    if kind == "sine":
        return -(math.cos(math.pi * t) - 1) / 2
    return t


def textured_bg(w, h, seed=1):
    r = np.random.default_rng(seed)
    base = r.integers(200, 245, (h // 6 + 1, w // 6 + 1, 1)).astype(np.uint8)
    base = cv2.resize(np.repeat(base, 3, 2), (w, h), interpolation=cv2.INTER_NEAREST)
    return cv2.GaussianBlur(base, (5, 5), 0)


# ---------------- 0회차 ----------------
def ep00_dot():
    v = Writer("ep00_dot"); s = sprite("asst_smile", 56); n = 96
    trail = []
    for i in range(n):
        f = blank(); t = i / FPS
        cx, cy = 120 + 70 * math.cos(2 * math.pi * t / 2), 135 + 70 * math.sin(2 * math.pi * t / 2)
        cv2.circle(f, (120, 135), 70, (225, 225, 225), 1, cv2.LINE_AA)
        paste(f, s, cx - 28, cy - 28)
        trail.append((t, cx, cy))
        cv2.line(f, (250, 135), (470, 135), (210, 210, 210), 1)
        for k in range(1, len(trail)):
            x0 = 250 + trail[k - 1][0] / 4 * 220; x1 = 250 + trail[k][0] / 4 * 220
            cv2.line(f, (int(x0), int(trail[k - 1][1] - 120 + 135)), (int(x1), int(trail[k][1] - 120 + 135)), TEAL, 2, cv2.LINE_AA)
            cv2.line(f, (int(x0), int(trail[k - 1][2])), (int(x1), int(trail[k][2])), AMBER, 2, cv2.LINE_AA)
        v.add(f)
    v.close()


def ep00_diff():
    v = Writer("ep00_diff"); s = sprite("asst_smile", 72); prev = None
    bg = np.full((H, 240, 3), 235, np.uint8)
    for i in range(72):
        a = bg.copy(); paste(a, s, 10 + i * 2.2, 100 + 30 * math.sin(i / 6))
        d = np.zeros_like(a) if prev is None else cv2.absdiff(a, prev)
        d = cv2.convertScaleAbs(d, alpha=3.0)
        prev = a.copy()
        f = np.hstack([a, d]); cv2.line(f, (240, 0), (240, H), (180, 180, 180), 1); v.add(f)
    v.close()


# ---------------- 1회차 ----------------
def ep01_fps():
    v = Writer("ep01_fps")
    for i in range(72):
        f = blank(); t = i / FPS
        for row, fps in enumerate((6, 12, 24)):
            ts = math.floor(t * fps) / fps
            ph = (ts % 1.0)
            x = 40 + (ts / 3.0) * 400
            y = row * 90 + 78 - 60 * 4 * ph * (1 - ph)
            cv2.line(f, (20, row * 90 + 86), (460, row * 90 + 86), (200, 200, 200), 1)
            cv2.circle(f, (int(x), int(y)), 9, (TEAL, AMBER, NAVY)[row], -1, cv2.LINE_AA)
        v.add(f)
    v.close()


def ep01_codec():
    v = Writer("ep01_codec"); s = sprite("moa_smile", 64); prev = None
    bg = np.zeros((H, 240, 3), np.uint8)
    for y in range(H):
        bg[y, :] = (230 - y // 6, 220 - y // 10, 200)
    for i in range(72):
        a = bg.copy(); paste(a, s, 60 + 80 * math.sin(i / 10), 110)
        b = (a * 0.35 + 165).astype(np.uint8)
        if prev is not None:
            for by in range(0, H, 16):
                for bx in range(0, 240, 16):
                    if np.abs(a[by:by + 16, bx:bx + 16].astype(int) - prev[by:by + 16, bx:bx + 16]).max() > 12:
                        b[by:by + 16, bx:bx + 16] = a[by:by + 16, bx:bx + 16]
                        cv2.rectangle(b, (bx, by), (bx + 15, by + 15), AMBER, 1)
        prev = a.copy()
        f = np.hstack([a, b]); cv2.line(f, (240, 0), (240, H), (150, 150, 150), 1); v.add(f)
    v.close()


# ---------------- 2회차 ----------------
def ep02_detect():
    v = Writer("ep02_detect"); s = sprite("sia_smile", 70)
    bg = textured_bg(160, H, 3); prev = None
    for i in range(96):
        light = 1.0 + (0.12 if 50 <= i < 60 else 0.0)      # 잠깐 조명이 밝아짐
        a = bg.copy(); paste(a, s, -20 + i * 1.8, 120 + 10 * math.sin(i / 5))
        a = np.clip(a.astype(np.float32) * light, 0, 255).astype(np.uint8)
        g = cv2.cvtColor(a, cv2.COLOR_BGR2GRAY)
        d1 = np.zeros_like(g) if prev is None else (cv2.absdiff(g, prev) > 18).astype(np.uint8) * 255
        d2 = (cv2.absdiff(g, cv2.cvtColor(bg, cv2.COLOR_BGR2GRAY)) > 18).astype(np.uint8) * 255
        prev = g
        f = np.hstack([a, cv2.cvtColor(d1, cv2.COLOR_GRAY2BGR), cv2.cvtColor(d2, cv2.COLOR_GRAY2BGR)])
        for x in (160, 320):
            cv2.line(f, (x, 0), (x, H), (150, 150, 150), 1)
        v.add(f)
    v.close()


def ep02_flow():
    v = Writer("ep02_flow")
    tex = textured_bg(W * 2, H * 2, 11)
    prev = None
    for i in range(72):
        M = cv2.getRotationMatrix2D((W, H), i * 1.5, 1.0)
        rot = cv2.warpAffine(tex, M, (W * 2, H * 2))[H // 2:H // 2 + H, W // 2:W // 2 + W].copy()
        g = cv2.cvtColor(rot, cv2.COLOR_BGR2GRAY)
        f = rot.copy()
        if prev is not None:
            fl = cv2.calcOpticalFlowFarneback(prev, g, None, 0.5, 3, 15, 3, 5, 1.2, 0)
            for y in range(15, H, 22):
                for x in range(15, W, 22):
                    dx, dy = fl[y, x]
                    cv2.arrowedLine(f, (x, y), (int(x + dx * 4), int(y + dy * 4)), AMBER, 1, cv2.LINE_AA, tipLength=0.35)
        prev = g; v.add(f)
    v.close()


# ---------------- 3회차 ----------------
def stick(f, cx, base, angles, color):
    """angles: dict(어깨L,팔꿈치L,어깨R,팔꿈치R,엉덩이L,무릎L,엉덩이R,무릎R) 도 단위"""
    neck = (cx, base - 70); hip = (cx, base - 30)
    cv2.circle(f, (cx, base - 82), 10, color, 2, cv2.LINE_AA)
    cv2.line(f, neck, hip, color, 2, cv2.LINE_AA)
    def limb(o, a1, a2, l1, l2):
        p1 = (int(o[0] + l1 * math.sin(math.radians(a1))), int(o[1] + l1 * math.cos(math.radians(a1))))
        p2 = (int(p1[0] + l2 * math.sin(math.radians(a1 + a2))), int(p1[1] + l2 * math.cos(math.radians(a1 + a2))))
        cv2.line(f, o, p1, color, 2, cv2.LINE_AA); cv2.line(f, p1, p2, color, 2, cv2.LINE_AA)
    limb(neck, angles[0], angles[1], 18, 16); limb(neck, angles[2], angles[3], 18, 16)
    limb(hip, angles[4], angles[5], 18, 16); limb(hip, angles[6], angles[7], 18, 16)


def ep03_actions():
    v = Writer("ep03_actions")
    for i in range(72):
        f = blank(); t = i / FPS
        w = math.sin(2 * math.pi * t * 1.5)
        stick(f, 80, 200, (20, 0, -150 + 25 * w, -30 + 30 * w, 8, 0, -8, 0), TEAL)          # 손 흔들기
        s = math.sin(2 * math.pi * t)
        stick(f, 240, 200, (25 * s, -10, -25 * s, -10, -25 * s, 10 + 15 * max(0, s), 25 * s, 10 + 15 * max(0, -s)), NAVY)  # 걷기
        ph = (t % 1.0); jump = 40 * 4 * ph * (1 - ph) if ph < 1 else 0
        stick(f, 400, int(200 - jump), (150, 0, -150, 0, 10, 20 * (1 - jump / 40), -10, 20 * (1 - jump / 40)), AMBER)    # 점프
        cv2.line(f, (20, 202), (460, 202), (200, 200, 200), 1)
        v.add(f)
    v.close()


# ---------------- 4회차 ----------------
def ep04_mask():
    v = Writer("ep04_mask"); sh = sprite("asst_smile", 70); sm = sprite("moa_smile", 70)
    P = 30; mask = rng.random((H // P + 1, 240 // P + 1)) < 0.75
    for i in range(72):
        a = np.full((H, 240, 3), 245, np.uint8)
        paste(a, sh, 20 + i * 1.2, 40); paste(a, sm, 150 - i * 1.0, 150)
        b = a.copy()
        for gy in range(0, H, P):
            for gx in range(0, 240, P):
                if mask[gy // P, gx // P]:
                    b[gy:gy + P, gx:gx + P] = 190
                cv2.rectangle(b, (gx, gy), (gx + P - 1, gy + P - 1), (220, 220, 220), 1)
        f = np.hstack([b, a]); cv2.line(f, (240, 0), (240, H), (150, 150, 150), 1); v.add(f)
    v.close()


# ---------------- 5회차 ----------------
def ep05_interp():
    v = Writer("ep05_interp"); s = sprite("asst_smile", 60)
    A = blank(W, 135); paste(A, s, 40, 40)
    B = blank(W, 135); paste(B, s, 380, 40)
    for i in range(72):
        t = ease("sine", (i % 36) / 30.0)
        top = cv2.addWeighted(A, 1 - t, B, t, 0)
        bot = blank(W, 135); paste(bot, s, 40 + 340 * t, 40)
        f = np.vstack([top, bot]); cv2.line(f, (0, 135), (W, 135), (180, 180, 180), 1); v.add(f)
    v.close()


def ep05_noise():
    v = Writer("ep05_noise"); s = sprite("sia_smile", 150)
    base = blank(); paste(base, s, 165, 60); base = base.astype(np.float32) / 255
    eps = rng.standard_normal(base.shape).astype(np.float32)
    for i in range(96):
        sig = (i / 47) if i < 48 else (95 - i) / 47
        x = np.clip(base + 0.6 * sig * eps, 0, 1)
        v.add((x * 255).astype(np.uint8))
    v.close()


# ---------------- 6회차 ----------------
def ep06_easing():
    v = Writer("ep06_easing")
    rows = [("asst_smile", "back", 1.2, TEAL), ("sia_smile", "cubic", 1.6, SIA), ("moa_smile", "sine", 2.4, MOA)]
    sp = {r[0]: sprite(r[0], 64) for r in rows}
    for i in range(96):
        f = blank(); t = i / FPS
        for k, (nm, kind, dur, col) in enumerate(rows):
            y = 12 + k * 86
            cv2.line(f, (40, y + 66), (440, y + 66), (215, 215, 215), 1)
            p = ease(kind, t / dur)
            paste(f, sp[nm], 20 + 360 * p, y)
        v.add(f)
    v.close()


def ep06_rig():
    v = Writer("ep06_rig"); trail = []
    for i in range(72):
        f = blank(); t = i / FPS
        a1 = -60 + 30 * math.sin(2 * math.pi * t * 0.8); a2 = 50 + 40 * math.sin(2 * math.pi * t * 0.8 + 1)
        o = (200, 170); L1, L2 = 90, 75
        p1 = (o[0] + L1 * math.cos(math.radians(a1)), o[1] + L1 * math.sin(math.radians(a1)))
        p2 = (p1[0] + L2 * math.cos(math.radians(a1 - a2)), p1[1] + L2 * math.sin(math.radians(a1 - a2)))
        trail.append(p2)
        for k in range(1, len(trail)):
            cv2.line(f, tuple(map(int, trail[k - 1])), tuple(map(int, trail[k])), (190, 190, 190), 1, cv2.LINE_AA)
        cv2.line(f, o, tuple(map(int, p1)), NAVY, 6, cv2.LINE_AA); cv2.line(f, tuple(map(int, p1)), tuple(map(int, p2)), TEAL, 6, cv2.LINE_AA)
        for p, c in ((o, NAVY), (p1, NAVY), (p2, AMBER)):
            cv2.circle(f, tuple(map(int, p)), 7, c, -1, cv2.LINE_AA)
        v.add(f)
    v.close()


# ---------------- 7회차 ----------------
def face(f, cx, cy, z):
    a, b = z
    hue = int(90 + 80 * a) % 180
    hair = cv2.cvtColor(np.uint8([[[hue, 150, 200]]]), cv2.COLOR_HSV2BGR)[0, 0].tolist()
    w = int(52 + 10 * b)
    cv2.ellipse(f, (cx, cy - 8), (w + 10, 64), 0, 180, 360, hair, -1, cv2.LINE_AA)
    cv2.ellipse(f, (cx, cy + 10), (w, 60), 0, 0, 360, (210, 225, 250), -1, cv2.LINE_AA)
    cv2.ellipse(f, (cx, cy - 30), (w + 6, 26), 0, 180, 360, hair, -1, cv2.LINE_AA)
    er = int(9 + 5 * (a + 1) / 2)
    for dx in (-22, 22):
        cv2.ellipse(f, (cx + dx, cy + 8), (er, er + 3), 0, 0, 360, (90, 60, 40), -1, cv2.LINE_AA)
        cv2.circle(f, (cx + dx - 3, cy + 4), 3, (255, 255, 255), -1, cv2.LINE_AA)
    curve = int(8 * b)
    cv2.ellipse(f, (cx, cy + 38), (14, abs(curve) + 1), 0, 0 if curve >= 0 else 180, 180 if curve >= 0 else 360, (80, 80, 200), 2, cv2.LINE_AA)


def ep07_latent():
    v = Writer("ep07_latent")
    for i in range(96):
        f = blank(); t = i / 96 * 2 * math.pi
        z = (math.cos(t), math.sin(t))
        face(f, 300, 140, z)
        cv2.circle(f, (90, 135), 60, (210, 210, 210), 1, cv2.LINE_AA)
        cv2.line(f, (30, 135), (150, 135), (230, 230, 230), 1); cv2.line(f, (90, 75), (90, 195), (230, 230, 230), 1)
        cv2.circle(f, (int(90 + 60 * z[0]), int(135 - 60 * z[1])), 7, AMBER, -1, cv2.LINE_AA)
        v.add(f)
    v.close()


# ---------------- 8회차 ----------------
def ep08_denoise():
    v = Writer("ep08_denoise"); s = sprite("asst_smile", 190)
    x0 = blank(); paste(x0, s, 145, 40); x0 = x0.astype(np.float32) / 127.5 - 1
    eps = rng.standard_normal(x0.shape).astype(np.float32)
    T = 1000; betas = np.linspace(1e-4, 0.02, T); abar = np.cumprod(1 - betas)
    steps = list(np.linspace(T - 1, 0, 72).astype(int)) + [0] * 24
    for t in steps:
        x = math.sqrt(abar[t]) * x0 + math.sqrt(1 - abar[t]) * eps
        v.add(np.clip((x + 1) * 127.5, 0, 255).astype(np.uint8))
    v.close()


ALL = [ep00_dot, ep00_diff, ep01_fps, ep01_codec, ep02_detect, ep02_flow, ep03_actions, ep04_mask,
       ep05_interp, ep05_noise, ep06_easing, ep06_rig, ep07_latent, ep08_denoise]

if __name__ == "__main__":
    pick = sys.argv[1] if len(sys.argv) > 1 else ""
    for fn in ALL:
        if fn.__name__.startswith(pick):
            fn()
