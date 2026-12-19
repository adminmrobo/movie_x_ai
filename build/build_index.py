# -*- coding: utf-8 -*-
"""시리즈 첫 화면(index.html)."""
import os

PLAN = [  # 회차 계획(빌드된 회차는 EPS에서 덮어씀)
    (0, "00_math_stats", "영상을 읽는 수학·통계", "시간에 따른 위치, 차이, 평균과 흔들림, 다음 장면의 확률"),
    (1, "01_video_is_numbers", "영상은 숫자다", "픽셀과 색, fps, 영상 한 편의 크기, 바뀐 부분만 저장하는 코덱"),
    (2, "02_rule_based_seeing", "사람이 짠 규칙으로 보기", "프레임 차이, 배경 빼기, 광학 흐름, 규칙의 한계"),
    (3, "03_learning_to_see", "데이터로 보기", "합성곱, 3D 합성곱, 동작 분류, 데이터의 양"),
    (4, "04_video_transformer", "어떤 영상도 알아보는 기계", "조각내기, 어텐션, 가리고 맞히기, 글과 영상 잇기"),
    (5, "05_noise_inbetween", "잡음과 사이 프레임", "섞기와 유령, 움직임 따라 채우기, 잡음 재기, 잡음 섞는 비율"),
    (6, "06_rule_based_motion", "규칙으로 움직이기", "키프레임, 이징, 뼈대와 관절, 세 사람의 움직임 성격"),
    (7, "07_neural_motion", "신경망으로 움직이기", "GAN, 내용과 움직임 나누기, 잠재 공간 걷기 · 로컬 Wan 예정"),
    (8, "08_diffusion_video", "노이즈에서 영상으로", "잡음 지우기, 줄여서 지우기, 글로 방향 잡기, 첫 그림에서 시작 · 로컬 Wan 예정"),
]


def write(root, eps, series, version, author, cast):
    built = {e["num"]: e for e in eps}
    cards = []
    for n, slug, title, sub in PLAN:
        tag = '<span class="badge live">초안 공개</span>' if n in built else '<span class="badge">준비 중</span>'
        if n >= 7:
            tag += '<span class="badge plan">로컬 Wan 제작 예정</span>'
        href = "episodes/%s/index.html" % slug
        inner = '<span class="n">%d회차 · %s</span><b>%s</b><span class="note">%s</span>' % (n, "인식" if n <= 4 else "생성", title, sub)
        cards.append(('<a class="card" href="%s">%s<p style="margin:8px 0 0">%s</p></a>' % (href, inner, tag)) if n in built else
                     '<div class="card" style="border:1px dashed var(--line);border-radius:14px;padding:16px">%s<p style="margin:8px 0 0">%s</p></div>' % (inner, tag))
    castdiv = "".join('<div class="who"><img src="assets/chars/%s.webp" alt="%s"><b>%s</b>%s</div>' % (i, nm, nm, d) for i, nm, d in cast)
    html = """<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{series} (movie_x_ai)</title>
<meta name="description" content="영상을 알아보는 원리를 규칙 기반과 딥러닝으로 설명하고, 그 화살표를 뒤집어 영상 생성까지 따라가는 9회차 시리즈. 최종 목표는 하루·시아·모아가 움직이는 영상.">
<meta name="ahnboat:skill" content="ai-lab-explainer-plain 1.6">
<meta property="og:title" content="{series}">
<meta property="og:type" content="website">
<meta property="og:image" content="https://adminmrobo.github.io/movie_x_ai/assets/og/cover_series.jpg">
<link rel="stylesheet" href="assets/css/movie.css">
</head>
<body>
<div class="wrap">
<header class="top">
  <div class="crumb">ahnboat.xyz 연구실 · 캐릭터 × 인공지능 영상 편</div>
  <h1>{series}</h1>
  <p class="sub">영상을 알아보는 과정을 거꾸로 돌리면 영상을 만들 수 있다.</p>
  <p class="by">{author} · {version}</p>
</header>

<section>
  <figure style="margin:0 0 16px"><img src="assets/img/cover_series.webp" alt="밝은 연구실 속 작은 영화 스튜디오. 빛나는 화면 앞에서 하루·시아·모아가 손을 흔들고, 박사는 카메라, 초파리 연구원은 조명, 주판봇은 슬레이트를 든 치비 표지 (GPT 이미지로 생성)" width="1600" height="900" style="width:100%;height:auto;border-radius:14px;display:block"></figure>
  <div class="box key">
    <h3>처음 오신 분께 — 세 줄 요약</h3>
    <ol class="three">
      <li><b>무엇을:</b> 기계가 영상을 알아보는 원리(규칙 기반 → 딥러닝)를 먼저 배우고, 그 화살표를 뒤집어 영상을 만드는 원리(규칙 애니메이션 → GAN → 확산 모델)까지 따라갑니다.</li>
      <li><b>왜 알아야 하나:</b> 영상 생성 도구에 무엇을 적어야 하는지, 결과가 왜 깜빡이거나 얼굴이 바뀌는지는 이 원리를 알아야 보입니다.</li>
      <li><b>어디에 쓰나:</b> 최종 목표는 연구실 캐릭터 <b>하루·시아·모아가 움직이는 영상</b>을 로컬 컴퓨터(Wan 2.2)로 직접 만드는 것입니다.</li>
    </ol>
  </div>
  <div class="box plan"><span class="badge plan">로컬 Wan 제작 예정</span>
    <p style="margin:6px 0 0">7·8회차의 실제 생성 영상은 로컬 Wan 2.2(RTX 5060 Ti 16GB)로 만들 예정입니다. 지금은 원리 실험과 코드로 만든 영상으로 먼저 공개하고, 생성 결과가 나오면 같은 자리에 더합니다. 작업 도구: <a href="https://github.com/adminmrobo/movie_x_ai/tree/main/tools/wan">tools/wan</a></p></div>
</section>

<section>
  <h2>전체 흐름 — 0회차부터 8회차까지 이어지는 순서</h2>
  <div class="scroll"><table class="t">
    <tr><th>구간</th><th>회차</th><th>이어지는 까닭</th></tr>
    <tr><td>준비</td><td>0 · 1</td><td>영상을 숫자로 읽는 수학과, 영상이 실제로 어떤 숫자인지</td></tr>
    <tr><td>알아보기</td><td>2 · 3 · 4</td><td>사람이 짠 규칙이 조명·그림자에 막히자 데이터로 배우고, 더 넓게 보려고 조각과 어텐션을 씀</td></tr>
    <tr><td>화살표 뒤집기</td><td>5</td><td>사이 프레임과 잡음 — 알아보기와 만들기를 잇는 다리</td></tr>
    <tr><td>만들기</td><td>6 · 7 · 8</td><td>규칙 애니메이션이 손이 많이 들자 신경망으로, 흔들림을 줄이려고 확산 모델로</td></tr>
  </table></div>
</section>

<section>
  <h2>회차</h2>
  <div class="ep-grid">{cards}</div>
</section>

<section>
  <h2>회차마다 들어 있는 것</h2>
  <div class="cast">
    <div class="who"><b>다이어그램</b>오늘 쌓을 순서와 원리 그림</div>
    <div class="who"><b>직접 움직이는 실험</b>슬라이더로 숫자를 바꾸면 결과가 바로 바뀝니다</div>
    <div class="who"><b>차트</b>실험 결과를 숫자와 그래프로</div>
    <div class="who"><b>실제로 보는 영상</b>tools/make_videos.py가 코드로 만든 영상</div>
    <div class="who"><b>끝부분</b>실행 코드 · 용어 · 비유가 틀리는 지점 · 교육자 TIP · 지식 색인</div>
  </div>
</section>

<section>
  <h2>연구실 식구들</h2>
  <div class="cast">{cast}</div>
</section>

<section>
  <h2>이어서 볼 곳</h2>
  <ul>
    <li><a href="https://adminmrobo.github.io/voice_x_ai/">소리를 듣는 기계, 소리를 만드는 기계 (voice_x_ai)</a> — 같은 틀의 소리 편. 하루·시아·모아의 목소리</li>
    <li><a href="https://adminmrobo.github.io/motion_ai_series_lab/">생성형 AI 시리즈 연구실</a> — 동작 AI, 애니메이션 생성, GPU 속 그림 한 장</li>
    <li><a href="https://adminmrobo.github.io/inference_engineering_study/">인퍼런스 스터디 북</a> — 모델을 빠르고 싸게 돌리는 법(8주차: 영상 입출력)</li>
    <li><a href="https://ahnboat.xyz">ahnboat.xyz</a></li>
  </ul>
</section>
<footer><p>{series} (movie_x_ai) · {version} · 글 · 안상선 ((주)M-Robo 대표) · 연구실 캐릭터 그림 © 안상선</p></footer>
</div>
</body>
</html>
""".format(series=series, author=author, version=version, cards="".join(cards), cast=castdiv)
    with open(os.path.join(root, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    print("index.html")
