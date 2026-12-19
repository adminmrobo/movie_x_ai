# -*- coding: utf-8 -*-
"""movie_x_ai 페이지 빌드 — build/ep*.py의 내용으로 episodes/NN_*/index.html과 index.html을 만든다.

  python3 build/build.py
"""
import html, json, os, re, sys, importlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
SERIES = "영상을 보는 기계, 영상을 만드는 기계"
VERSION = "v0.1(2026-12-19)"
AUTHOR = ('글 · 안상선 (<a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">저자 소개</a>) · (주)M-Robo 대표')
WHO = {
    "doc": ("박사", "doc_front", "doc"), "doc2": ("박사", "doc_think", "doc"), "doc3": ("박사", "doc_magic", "doc"),
    "haru": ("하루", "asst_smile", ""), "haru2": ("하루", "asst_shock", ""), "haru3": ("하루", "asst_proud", ""),
    "fly": ("초파리 연구원", "fly_clip", "fly"), "fly2": ("초파리 연구원", "fly_coffee", "fly"),
    "robo": ("주판봇", "robo_smile", "robo"), "robo2": ("주판봇", "robo_sigh", "robo"),
    "sia": ("시아", "sia_smile", ""), "moa": ("모아", "moa_smile", ""), "moa2": ("모아", "moa_cheer", ""),
}
CAST = [("doc_front", "박사", "해설. 단계마다 질문으로 열고 해석으로 닫습니다"),
        ("asst_smile", "조수 하루", "수식 상자에서 독자 대신 묻습니다. 영상의 첫 주인공"),
        ("fly_clip", "초파리 연구원", "원리부터 의심하고 실험을 제안합니다"),
        ("robo_smile", "주판봇", "결과부터 서두르다 자주 틀립니다"),
        ("sia_smile", "인턴 시아", "차분하게 숫자를 읽어 줍니다"),
        ("moa_smile", "인턴 모아", "느리지만 꼼꼼하게 결과를 확인합니다")]

E = html.escape

def _cover_alts():
    out = {}
    try:
        for line in open(os.path.join(ROOT, "specs", "gpt_jobs_covers.jsonl"), encoding="utf-8"):
            j = json.loads(line)
            k = j["key"].replace("cover_", "")
            out["series" if k == "series" else int(k[2:])] = j["alt"] + " (치비 표지, GPT 이미지로 생성)"
    except FileNotFoundError:
        pass
    out[1] = "빛나는 픽셀 화면에 손전등으로 빨강·초록·파랑 빛을 비추는 시아와, 주판을 튕기며 놀란 주판봇 (치비 표지, GPT 이미지로 생성)"
    out[5] = "진한 하루 두 명 사이에 반투명한 하루가 겹쳐 있고, 박사가 왼쪽에서 오른쪽으로 휘는 화살표를 그리는 장면 (치비 표지, GPT 이미지로 생성)"
    return out

COVER_ALT = _cover_alts()


def talk(lines, up="../../"):
    out = ['<div class="talk">']
    for who, text in lines:
        name, img, cls = WHO[who]
        out.append('<div class="line %s"><img src="%sassets/chars/%s.webp" alt="%s"><p><b>%s</b>%s</p></div>' % (cls, up, img, name, name, text))
    out.append("</div>")
    return "\n".join(out)


def mathbox(m):
    rows = "".join('<tr><td>%s</td><td>%s</td></tr>' % r for r in m["rows"])
    calc = "".join("<p>%s</p>" % p for p in m["calc"])
    return ('<div class="mathq"><h4>수식이 어려운 조수가 대신 물어봅니다</h4>'
            '<div class="q"><img src="../../assets/chars/asst_shock.webp" alt="하루"><p style="margin:0">%s</p></div>'
            '<p class="note" style="margin:0">학교 수학으로 보면: %s</p><div class="eq">%s</div><table>%s</table>'
            '<div class="calc"><p><b>숫자로 한 번 해 보기</b></p>%s</div>'
            '<div class="q" style="margin:10px 0 0"><img src="../../assets/chars/asst_proud.webp" alt="하루"><p style="margin:0">%s</p></div></div>'
            % (m["q"], m["school"], m["eq"], rows, calc, m["ans"]))


def step(i, s):
    why = s["why"]
    whybox = ('<div class="why"><h4>왜 이렇게 하나</h4><p><b>무엇이 문제인가:</b> %s</p><p><b>그냥 하면 막히는 곳:</b> %s</p>'
              '<p><b>쉽게 말하면:</b> %s</p></div>' % why)
    pair = '<div class="pair">%s%s</div>' % (whybox, mathbox(s["math"]) if s.get("math") else
                                             '<div class="why" style="background:var(--soft)"><h4>이 단계는 수식 없이</h4><p>%s</p></div>' % s.get("nomath", ""))
    daily = '<div class="daily"><div><b>일상으로 치면</b> %s</div><div><b>영상 작업에서는</b> %s</div></div>' % s["daily"]
    p = s["panel"]
    panel = '<div class="panel" id="p%s"><h4>실험 — %s</h4>%s<div class="out" id="o%s"></div>%s</div>' % (
        s["id"], p["title"], p["html"], s["id"], ('<p class="note" style="margin:8px 0 0">%s</p>' % p["note"]) if p.get("note") else "")
    interp = '<ol class="three">%s</ol>' % "".join("<li>%s</li>" % x for x in s["interp"])
    vid = ""
    if s.get("video"):
        f, cap = s["video"]
        vid = ('<div class="clips"><div class="clip"><video src="../../video/%s.mp4" poster="../../video/%s.jpg" controls muted loop playsinline preload="none"></video>'
               '<div class="cap">%s</div></div></div>' % (f, f, cap))
    judge = ""
    if s.get("judge"):
        t, body, ans = s["judge"]
        judge = '<div class="ai-judge"><h4>AI 결과, 그대로 써도 될까? — %s</h4><p>%s</p><details><summary>답 보기</summary><p style="margin:0">%s</p></details></div>' % (t, body, ans)
    plan = ('<div class="box plan"><span class="badge plan">로컬 Wan 제작 예정</span><p style="margin:6px 0 0">%s</p></div>' % s["plan"]) if s.get("plan") else ""
    q = s["quiz"]
    opts = "".join('<button data-ok="%d">%s</button>' % (1 if ok else 0, t) for t, ok in q["opts"])
    quiz = '<div class="quiz" data-ok="%s" data-hint="%s"><div class="qq">확인 퀴즈 — %s</div><div class="opts">%s</div><div class="fb" aria-live="polite"></div></div>' % (
        E(q["ok"]), E(q["hint"]), q["q"], opts)
    return """
<!-- ===== 단계 {n} ===== -->
<section class="step" id="s{id}">
  <span class="badge tag">단계 {n}</span><span class="badge">{tag}</span>
  <h2>{title}</h2>
  <p>{lead}</p>
  {pair}
  {daily}
  {talk}
  {panel}
  <h3>실험에서 읽을 것</h3>
  {interp}
  {vid}
  {judge}
  {plan}
  <p class="limit"><b>주의할 점:</b> {limit}</p>
  {quiz}
</section>""".format(n=i, id=s["id"], tag=s["tag"], title=s["title"], lead=s["lead"], pair=pair, daily=daily, talk=talk(s["talk"]),
                     panel=panel, interp=interp, vid=vid, judge=judge, plan=plan, limit=s["limit"], quiz=quiz)


def kg_block(ep):
    nodes = ep["kg"]
    items = "".join('<li><span class="badge tag">%s</span> %s</li>' % (t, E(l)) for t, l in nodes)
    jsonld = {"@context": "https://schema.org", "@type": "LearningResource", "name": ep["title"],
              "isPartOf": {"@type": "CreativeWorkSeries", "name": SERIES},
              "author": {"@type": "Person", "name": "안상선"}, "inLanguage": "ko", "version": VERSION,
              "teaches": [{"@type": "DefinedTerm", "name": l, "additionalType": t} for t, l in nodes],
              "citation": [r[0] for r in ep["refs"]]}
    bib = "\n".join("@misc{ref%d,\n  note = {%s}%s\n}" % (k + 1, r[0], (",\n  url = {%s}" % r[1]) if len(r) > 1 and r[1] else "")
                    for k, r in enumerate(ep["refs"]))
    data = json.dumps({"id": "movie_x_ai_ep%02d" % ep["num"], "jsonld": jsonld, "bib": bib}, ensure_ascii=False).replace("</", "<\\/")
    return """
<section id="kg">
  <h2>지식 색인 — 이 페이지에서 찾아보기</h2>
  <p class="note">개념(Concept) · 방법(Method) · 쓰임(Application) · 비유(Analogy) · 열린 질문(OpenQuestion)으로 나눴습니다.</p>
  <ul style="columns:2;list-style:none;padding:0">{items}</ul>
</section>
<section id="export">
  <h2>온톨로지·서지 꾸러미 — 이 페이지의 지식을 가져가기</h2>
  <p>이 페이지의 개념과 참고 문헌을 기계가 읽는 형식으로 내려받습니다.</p>
  <p><button id="dl-json">JSON-LD 내려받기</button> <button id="dl-bib">BibTeX 내려받기</button></p>
  <script type="application/json" id="kg-data">{data}</script>
</section>""".format(items=items, data=data)


def tail(ep):
    c = ep["code"]
    terms = "".join("<tr><td><b>%s</b></td><td>%s</td></tr>" % t for t in ep["terms"])
    anal = "".join("<tr><td>%s</td><td>%s</td></tr>" % a for a in ep["analogies"])
    refs = "".join("<li>%s%s</li>" % (r[0], (' — <a href="%s">링크</a>' % r[1]) if len(r) > 1 and r[1] else "") for r in ep["refs"])
    tip = ep["tip"]
    ops = "".join("<li>%s</li>" % o for o in tip["ops"])
    myths = "".join("<tr><td>%s</td><td>%s</td></tr>" % m for m in tip["myths"])
    qs = "".join("<details><summary>%s</summary><p style='margin:0'>%s</p></details>" % q for q in tip["questions"])
    summ = "".join("<tr><td>%s</td><td>%s</td><td>%s</td></tr>" % r for r in ep["summary"])
    nx = ep["next"]
    return """
<section id="chars">
  <h2>오늘의 영상 설계 — 하루·시아·모아</h2>
  {chars}
</section>
<section id="code">
  <h2>실행 코드 — 이 페이지를 직접 돌려 보기</h2>
  <p>{cnote}</p>
  <pre><code>{snippet}</code></pre>
  <p class="note">전체 코드: <a href="https://github.com/adminmrobo/movie_x_ai/blob/main/{cfile}">{cfile}</a> · Colab 노트북은 준비 중입니다(notebooks/README.md).</p>
</section>
<section id="terms">
  <h2>용어 정리</h2>
  <div class="scroll"><table class="t"><tr><th>낱말</th><th>뜻</th></tr>{terms}</table></div>
</section>
<section id="analogy">
  <h2>비유 모음 — 그리고 비유가 틀리는 지점</h2>
  <div class="scroll"><table class="t"><tr><th>비유</th><th>여기서 틀립니다</th></tr>{anal}</table></div>
</section>
<section id="summary">
  <h2>정리 — 다음 회차로</h2>
  <div class="scroll"><table class="t"><tr><th>단계</th><th>한 줄</th><th>식·규칙</th></tr>{summ}</table></div>
  {nexttalk}
  <p><a href="{nlink}">{nlabel} →</a></p>
</section>
<section id="refs">
  <h2>저자 소개와 레퍼런스</h2>
  <p>안상선 — 경제학 박사, (주)M-Robo 대표. 인공지능 분야 논문을 쓰고 대학원에서 강의합니다. <a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">저자 소개</a></p>
  <ol>{refs}</ol>
  <p class="note">이 페이지의 숫자는 이해를 돕는 <b>예시값</b>입니다. 영상은 모두 tools/make_videos.py가 코드로 만든 것이며, 사람이나 다른 작품의 영상을 쓰지 않았습니다.</p>
</section>
<section id="tip">
  <h2>교육자를 위한 TIP</h2>
  <h3>운영안</h3><ol>{ops}</ol>
  <h3>흔한 오해</h3>
  <div class="scroll"><table class="t"><tr><th>오해</th><th>실제로는</th></tr>{myths}</table></div>
  <h3>확인 문제 (해설은 눌러서 펼치기)</h3>{qs}
</section>
""".format(chars=ep["chars"], cnote=c["note"], snippet=E(c["snippet"]), cfile=c["file"], terms=terms, anal=anal, summ=summ,
           nexttalk=talk(nx[2]), nlink=nx[0], nlabel=nx[1], refs=refs, ops=ops, myths=myths, qs=qs)


def page(ep):
    n = ep["num"]
    prev = ('<a href="../%s/index.html">← %d회차</a>' % (EPS[n - 1]["slug"], n - 1)) if n > 0 else ""
    nxt = (' · <a href="../%s/index.html">%d회차 →</a>' % (EPS[n + 1]["slug"], n + 1)) if n + 1 < len(EPS) else ""
    badges = '<span class="badge">%d회차</span><span class="badge live">초안 공개</span>' % n
    if ep.get("plan"):
        badges += '<span class="badge plan">로컬 Wan 제작 예정</span>'
    toc = "".join('<li><a href="#s%s">%s</a></li>' % (s["id"], s["title"]) for s in ep["steps"])
    cast = "".join('<div class="who"><img src="../../assets/chars/%s.webp" alt="%s"><b>%s</b>%s</div>' % (i, nm, nm, d) for i, nm, d in CAST)
    steps = "".join(step(k + 1, s) for k, s in enumerate(ep["steps"]))
    three = "".join("<li><b>%s</b> %s</li>" % (h, t) for h, t in zip(("무엇을:", "왜 알아야 하나:", "어디에 쓰나:"), ep["three"]))
    return """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{n}회차 · {title} — {series}</title>
<meta name="description" content="{desc}">
<meta name="ahnboat:skill" content="ai-lab-explainer-plain 1.6">
<meta property="og:title" content="{n}회차 · {title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="article">
<meta property="og:image" content="https://adminmrobo.github.io/movie_x_ai/assets/og/cover_ep{n:02d}.jpg">
<link rel="stylesheet" href="../../assets/css/movie.css">
<style>{css}</style>
</head>
<body>
<div class="wrap">
<header class="top">
  <div class="crumb"><a href="../../index.html">{series}</a> · {n}회차 · {prev}{nxt}</div>
  <h1>{title}</h1>
  <p class="sub">{sub}</p>
  <p class="by">{author} · {version} · 기준 자료: {base}</p>
  <p>{badges}</p>
</header>

<section>
  <figure style="margin:0 0 16px"><img src="../../assets/img/cover_ep{n:02d}.webp" alt="{calt}" width="1600" height="900" style="width:100%;height:auto;border-radius:14px;display:block"></figure>
  <div class="box key">
    <h3>처음 오신 분께 — 세 줄 요약</h3>
    <ol class="three">{three}</ol>
    <details><summary>이 페이지에 나오는 낱말·약어 풀이</summary><p style="margin:0">{abbr}</p></details>
  </div>
</section>

<section id="cast">
  <h2>등장인물</h2>
  <div class="cast">{cast}</div>
</section>

<section id="why">
  <h2>오늘의 과제</h2>
  {intro}
</section>

<section id="map">
  <h2>전체 흐름 — 오늘 쌓을 순서</h2>
  <div class="box soft"><p style="margin:0">{map}</p></div>
  <nav class="toc box soft" aria-label="단계 목차"><b>오늘의 단계</b><ol>{toc}</ol>
  <a href="#chars">→ 오늘의 영상 설계</a> · <a href="#code">→ 실행 코드</a> · <a href="#kg">→ 지식 색인</a></nav>
</section>
{steps}
{extra}
{tail}
{kg}
<footer>
  <p>{series} · {n}회차 · {version} · 글 · 안상선 ((주)M-Robo 대표)</p>
  <p>출처: {base}. 숫자는 예시값이며 tools/ 스크립트로 다시 계산할 수 있습니다. 연구실 캐릭터 그림 © 안상선.</p>
</footer>
</div>
<script src="../../assets/js/movie-kit.js"></script>
<script src="ep{n:02d}.js"></script>
</body>
</html>
""".format(n=n, title=ep["title"], series=SERIES, desc=E(ep["desc"]), css=ep.get("css", ""), prev=prev, nxt=nxt, sub=ep["sub"],
           author=AUTHOR, version=VERSION, base=ep["base"], badges=badges, three=three, abbr=ep["abbr"], cast=cast,
           intro=talk(ep["intro"]), map=ep["map"], toc=toc, steps=steps, extra=ep.get("extra", ""), tail=tail(ep), kg=kg_block(ep), calt=E(COVER_ALT.get(n, "")))


EPS = []


def main():
    for k in range(9):
        try:
            mod = importlib.import_module("ep%02d" % k)
        except ModuleNotFoundError:
            break
        EPS.append(mod.EP)
    for ep in EPS:
        d = os.path.join(ROOT, "episodes", ep["slug"]); os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "index.html"), "w", encoding="utf-8") as f:
            f.write(page(ep))
        print("episodes/%s/index.html %dKB" % (ep["slug"], os.path.getsize(os.path.join(d, "index.html")) // 1024))
    import build_index
    build_index.write(ROOT, EPS, SERIES, VERSION, AUTHOR, CAST)


if __name__ == "__main__":
    main()
