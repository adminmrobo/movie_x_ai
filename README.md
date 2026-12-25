**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 영상을 보는 기계, 영상을 만드는 기계 (movie_x_ai)

> 영상을 알아보는 과정을 거꾸로 돌리면 영상을 만들 수 있다.

영상 **인식**의 원리를 규칙 기반(신호처리·통계)과 딥러닝으로 설명하고, 그 화살표를 뒤집어 **생성**까지 따라가는 9회차(0~8) 시리즈입니다. 최종 목표는 연구실 캐릭터 **하루·시아·모아가 움직이는 영상**을 로컬 컴퓨터(Wan 2.2)로 직접 만드는 것입니다.

[소리를 듣는 기계, 소리를 만드는 기계 (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/)와 같은 틀의 영상 편이며, GitHub Pages로 공개합니다.

- 공개 주소(Pages 설정 후): https://adminmrobo.github.io/movie_x_ai/
- 글 · 안상선 ((주)M-Robo 대표) · v0.1(2026-12-19)

> **로컬 Wan 제작 예정** — 7·8회차의 실제 생성 영상은 로컬 Wan 2.2(RTX 5060 Ti 16GB)로 만들 예정입니다. 지금은 원리 실험과 코드로 만든 영상으로 먼저 공개하고, 생성 결과가 나오면 같은 자리에 더합니다.

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## 구성

| 회차 | 제목 | 핵심 자료 | 상태 |
|---|---|---|---|
| 0 | [영상을 읽는 수학·통계](episodes/00_math_stats/index.html) | 위치 함수, MAD, √k 법칙, 마르코프 연쇄 | 초안 |
| 1 | [영상은 숫자다](episodes/01_video_is_numbers/index.html) | BT.601, fps, 원래 크기, H.264 키프레임 | 초안 |
| 2 | [사람이 짠 규칙으로 보기](episodes/02_rule_based_seeing/index.html) | 프레임 차이, 중앙값 배경, Horn-Schunck 1981, Lucas-Kanade 1981 | 초안 |
| 3 | [데이터로 보기](episodes/03_learning_to_see/index.html) | 합성곱, C3D 2015, I3D·Kinetics 2017, softmax | 초안 |
| 4 | [어떤 영상도 알아보는 기계](episodes/04_video_transformer/index.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | 초안 |
| 5 | [잡음과 사이 프레임](episodes/05_noise_inbetween/index.html) | 크로스페이드, RIFE 2022, SNR, DDPM 섞기 | 초안 |
| 6 | [규칙으로 움직이기](episodes/06_rule_based_motion/index.html) | 키프레임, 이징, 순운동학, 움직임 성격 | 초안 |
| 7 | [신경망으로 움직이기](episodes/07_neural_motion/index.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | 초안 · 로컬 Wan 제작 예정 |
| 8 | [노이즈에서 영상으로](episodes/08_diffusion_video/index.html) | DDPM 2020, 잠재 확산 2022, CFG 2022, DiT 2023, Wan 2025 | 초안 · 로컬 Wan 제작 예정 |

회차마다 **다이어그램 · 직접 움직이는 실험 · 차트 · 실제로 보는 영상(코드로 만든 것)**을 갖추고, 끝에 실행 코드 · 용어 정리 · 비유가 틀리는 지점 · 레퍼런스 · 교육자 TIP · 지식 색인 · 온톨로지·서지 꾸러미를 둡니다.

## 폴더

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## 로컬에서 보기

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## 다시 만들기

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## 캐릭터와 출처

- 연구실 캐릭터(박사·하루·초파리 연구원·주판봇·시아·모아) 그림 © 안상선.
- 모든 등장인물은 20대 성인입니다(박사는 성인 남성). 연구실 공통 수위 기준(방송 수준)을 따릅니다.
- 영상은 모두 코드로 만든 것이며, 다른 작품이나 실존 인물의 영상을 쓰지 않았습니다. 본문의 숫자는 예시값이며 tools/ 스크립트로 다시 계산할 수 있습니다.

---

<a id="en"></a>

# A machine that sees video, a machine that makes video (movie_x_ai)

> Run the process of recognizing video in reverse, and you can make video.

This is a 9-episode series (0–8) that explains the principles of video **recognition**, first with rule-based methods (signal processing and statistics) and then with deep learning, and then follows those arrows in reverse all the way to **generation**. The ultimate goal is to make videos of the lab characters **Haru, Sia, and Moa moving**, directly on a local computer (Wan 2.2).

It is a video edition of the same format as [A machine that hears sound, a machine that makes sound (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/), published via GitHub Pages.

- Public address (after Pages setup): https://adminmrobo.github.io/movie_x_ai/index.en.html
- Text · Ahn Sangsun (CEO, M-Robo Inc.) · v0.1 (2026-12-19)

> **Local Wan generation planned** — The actual generated videos for Episodes 7 and 8 are planned to be made with local Wan 2.2 (RTX 5060 Ti 16GB). For now, we are publishing the principle experiments and code-generated videos first, and will add the generated results in the same spots once they are ready.

## Language

This series is available in the original Korean and in 6 translated editions.

- To choose: use the 🌐 language selector in the top menu, or the 🌐 banner at the bottom right. Your chosen language is remembered by the browser.
- Auto-switch: When you first visit a Korean page, if your browser language is a supported one, you are moved to that language edition. If you open a translated URL, it opens as-is.
- Add `?lang=en` to the end of the URL to open directly in that language.
- Translated files follow the pattern `name.languagecode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## Structure

| Episode | Title | Key references | Status |
|---|---|---|---|
| 0 | [Math and statistics for reading video](episodes/00_math_stats/index.en.html) | Position function, MAD, √k law, Markov chains | Draft |
| 1 | [Video is numbers](episodes/01_video_is_numbers/index.en.html) | BT.601, fps, native resolution, H.264 keyframes | Draft |
| 2 | [Seeing with human-written rules](episodes/02_rule_based_seeing/index.en.html) | Frame differencing, median background, Horn-Schunck 1981, Lucas-Kanade 1981 | Draft |
| 3 | [Seeing by learning from data](episodes/03_learning_to_see/index.en.html) | Convolution, C3D 2015, I3D and Kinetics 2017, softmax | Draft |
| 4 | [A machine that recognizes any video](episodes/04_video_transformer/index.en.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | Draft |
| 5 | [Noise and in-between frames](episodes/05_noise_inbetween/index.en.html) | Crossfade, RIFE 2022, SNR, DDPM mixing | Draft |
| 6 | [Moving by rules](episodes/06_rule_based_motion/index.en.html) | Keyframes, easing, forward kinematics, character of motion | Draft |
| 7 | [Moving with neural networks](episodes/07_neural_motion/index.en.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | Draft · local Wan generation planned |
| 8 | [From noise to video](episodes/08_diffusion_video/index.en.html) | DDPM 2020, latent diffusion 2022, CFG 2022, DiT 2023, Wan 2025 | Draft · local Wan generation planned |

Each episode comes with a **diagram · a hands-on experiment · charts · real video (made with code)**, and ends with run code · a glossary · where the analogy breaks · references · educator tips · a knowledge index · an ontology & bibliography package.

## Folder

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## View locally

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## Rebuild

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## Characters and sources

- Lab characters (the Doctor, Haru, the Fruit Fly Researcher, AbaBot, Sia, Moa) art © Ahn Sangsun.
- All characters are adults in their 20s (the Doctor is an adult man). The lab-wide content standard (broadcast level) applies.
- All videos are made with code; no videos from other works or real people were used. The numbers in the text are example values and can be recalculated with the scripts in tools/.

---

<a id="zh"></a>

# 会看视频的机器，会生成视频的机器 (movie_x_ai)

> 把识别视频的过程倒过来，就能生成视频。

这是一个 9 集（0~8）系列，解释视频**识别**的原理（基于规则的方法：信号处理与统计；以及深度学习），并沿着箭头反向走到**生成**。最终目标是用本地电脑（Wan 2.2）亲手制作实验室角色**Haru、西娅、茉雅**动起来的视频。

与 [会听的机器，会发声的机器 (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/) 框架相同的视频篇，通过 GitHub Pages 公开。

- 公开地址（设置 Pages 后）：https://adminmrobo.github.io/movie_x_ai/index.zh.html
- 撰稿 · Ahn Sangsun（M-Robo 公司 CEO）· v0.1(2026-12-19)

> **本地 Wan 制作待定** — 第7·8集的实际生成视频计划用本地 Wan 2.2（RTX 5060 Ti 16GB）制作。目前先以原理实验与代码生成的视频公开，生成结果出来后再补到同一位置。

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言为支持的语言，则会切换到该语言版本。通过译文地址进入则直接打开。
- 在网址末尾加上 `?lang=en` 这样的参数，即可直接以该语言打开。
- 语言版文件的命名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## 结构

| 集数 | 标题 | 核心资料 | 状态 |
|---|---|---|---|
| 0 | [读懂视频的数学与统计](episodes/00_math_stats/index.zh.html) | 位置函数、MAD、√k 法则、马尔可夫链 | 初稿 |
| 1 | [视频就是数字](episodes/01_video_is_numbers/index.zh.html) | BT.601、fps、原始分辨率、H.264 关键帧 | 初稿 |
| 2 | [用人工规则来看](episodes/02_rule_based_seeing/index.zh.html) | 帧差、中值背景、Horn-Schunck 1981、Lucas-Kanade 1981 | 初稿 |
| 3 | [用数据来看](episodes/03_learning_to_see/index.zh.html) | 卷积、C3D 2015、I3D·Kinetics 2017、softmax | 初稿 |
| 4 | [能认出任何视频的机器](episodes/04_video_transformer/index.zh.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | 初稿 |
| 5 | [噪声与中间帧](episodes/05_noise_inbetween/index.zh.html) | 交叉淡化、RIFE 2022、SNR、DDPM 混合 | 初稿 |
| 6 | [用规则让它动起来](episodes/06_rule_based_motion/index.zh.html) | 关键帧、缓动、正运动学、运动风格 | 初稿 |
| 7 | [用神经网络让它动起来](episodes/07_neural_motion/index.zh.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | 初稿 · 本地 Wan 制作待定 |
| 8 | [从噪声到视频](episodes/08_diffusion_video/index.zh.html) | DDPM 2020、潜在扩散 2022、CFG 2022、DiT 2023、Wan 2025 | 初稿 · 本地 Wan 制作待定 |

每集都包含 **示意图 · 可动手操作的实验 · 图表 · 实际可看的视频（代码生成）**，末尾设有运行代码 · 术语整理 · 比喻不成立之处 · 参考文献 · 教育者 TIP · 知识索引 · 本体·文献包。

## 文件夹

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## 本地查看

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## 重新生成

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## 角色与出处

- 实验室角色（博士、Haru、果蝇研究员、算盘宝、西娅、茉雅）插画 © Ahn Sangsun。
- 所有登场人物均为 20 岁左右的成年人（博士为成年男性）。遵循实验室统一的尺度标准（广播级）。
- 视频均由代码生成，未使用其他作品或真实人物的影像。正文中的数字为示例值，可通过 tools/ 脚本重新计算。

---

<a id="ja"></a>

# 動画を見る機械、動画を作る機械（movie_x_ai）

> 動画を見分ける過程を逆にたどれば、動画を作ることができる。

動画の**認識**の原理を、ルールベース（信号処理・統計）と深層学習で説明し、その矢印を逆にして**生成**まで追いかける全9回（0〜8）のシリーズです。最終目標は、研究室のキャラクター**ハル・シア・モアが動く動画**を、ローカルPC（Wan 2.2）で直接作ることです。

[音を聞く機械、音を作る機械（voice_x_ai）](https://adminmrobo.github.io/voice_x_ai/)と同じ枠組みの動画編で、GitHub Pagesで公開します。

- 公開アドレス（Pages設定後）: https://adminmrobo.github.io/movie_x_ai/index.ja.html
- 文 · アン・サンソン（M-Robo株式会社代表）· v0.1（2026-12-19）

> **ローカルWan制作予定** — 7・8回の実際の生成動画は、ローカルのWan 2.2（RTX 5060 Ti 16GB）で作る予定です。今は原理の実験とコードで作った動画で先に公開し、生成結果が出たら同じ場所に加えます。

## 言語

このシリーズは韓国語の原本と外国語版6種類で見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合はその言語版に移ります。翻訳版のアドレスで入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## 構成

| 回 | タイトル | 主な資料 | 状態 |
|---|---|---|---|
| 0 | [動画を読む数学・統計](episodes/00_math_stats/index.ja.html) | 位置関数、MAD、√k則、マルコフ連鎖 | 初稿 |
| 1 | [動画は数字だ](episodes/01_video_is_numbers/index.ja.html) | BT.601、fps、元のサイズ、H.264のキーフレーム | 初稿 |
| 2 | [人が作ったルールで見る](episodes/02_rule_based_seeing/index.ja.html) | フレームの差、中央値の背景、Horn-Schunck 1981、Lucas-Kanade 1981 | 初稿 |
| 3 | [データで見る](episodes/03_learning_to_see/index.ja.html) | 畳み込み、C3D 2015、I3D・Kinetics 2017、softmax | 初稿 |
| 4 | [どんな動画も見分ける機械](episodes/04_video_transformer/index.ja.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | 初稿 |
| 5 | [ノイズと中間フレーム](episodes/05_noise_inbetween/index.ja.html) | クロスフェード、RIFE 2022、SNR、DDPMの混ぜ合わせ | 初稿 |
| 6 | [ルールで動く](episodes/06_rule_based_motion/index.ja.html) | キーフレーム、イージング、順運動学、動きの性格 | 初稿 |
| 7 | [ニューラルネットで動く](episodes/07_neural_motion/index.ja.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | 初稿 · ローカルWan制作予定 |
| 8 | [ノイズから動画へ](episodes/08_diffusion_video/index.ja.html) | DDPM 2020、潜在拡散 2022、CFG 2022、DiT 2023、Wan 2025 | 初稿 · ローカルWan制作予定 |

各回に**ダイアグラム・直接動かす実験・チャート・実際に見る動画（コードで作ったもの）**を備え、最後に実行コード・用語整理・たとえが外れる点・参考資料・教育者TIP・知識索引・オントロジー・書誌パッケージを置いています。

## フォルダ

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## ローカルで見る

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## 作り直す

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## キャラクターと出典

- 研究室のキャラクター（博士・ハル・ショウジョウバエ研究員・アバボット・シア・モア）の絵 © アン・サンソン。
- 登場人物はすべて20代の成人です（博士は成人男性）。研究室共通の表現基準（放送レベル）に従います。
- 動画はすべてコードで作ったもので、他の作品や実在の人物の映像は使っていません。本文の数字は例示値で、tools/のスクリプトで計算し直せます。

---

<a id="uz"></a>

# Videoni koʻradigan mashina, videoni yaratadigan mashina (movie_x_ai)

> Videoni tanish jarayonini teskari aylantirsak, video yaratish mumkin.

Bu seriya video **tanish**ning prinsipini qoida asosida (signal ishlovi va statistika) va chuqur oʻrganish bilan tushuntiradi, soʻng oʻsha oqimni teskari aylantirib **yaratish**gacha olib boradi. 9 bobli (0–8) seriya. Yakuniy maqsad — laboratoriya personajlari **Haru, Sia va Moa**ning harakatlanuvchi videosini mahalliy kompyuterda (Wan 2.2) oʻzimiz yaratish.

Bu [Ovozni eshitadigan mashina, ovoz yaratadigan mashina (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/) bilan bir xil tuzilishdagi video boʻlimi boʻlib, GitHub Pages orqali ochiq.

- Ochiq manzil (Pages sozlanganidan keyin): https://adminmrobo.github.io/movie_x_ai/index.uz.html
- Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · v0.1 (2026-12-19)

> **Mahalliy Wan yaratish rejalashtirilgan** — 7 va 8-boblardagi haqiqiy yaratilgan videolar mahalliy Wan 2.2 (RTX 5060 Ti 16GB) bilan yaratiladi. Hozircha prinsip tajribalari va kod bilan yaratilgan videolar bilan ochamiz, yaratish natijalari chiqqach, shu joyga qoʻshamiz.

## Til

Bu seriya koreyscha asl nusxa va 6 ta tarjimada koʻrish mumkin.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlagichidan yoki pastki oʻng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi marta kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, u oʻz holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda toʻgʻridan-toʻgʻri ochiladi.
- Tildagi fayllar `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Koʻrish](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilishi

| Bob | Sarlavha | Asosiy manbalar | Holat |
|---|---|---|---|
| 0 | [Videoni oʻqiydigan matematika va statistika](episodes/00_math_stats/index.uz.html) | Pozitsiya funksiyasi, MAD, √k qonuni, Markov zanjiri | Qoralama |
| 1 | [Video — bu sonlar](episodes/01_video_is_numbers/index.uz.html) | BT.601, fps, asl oʻlcham, H.264 kalit kadrlari | Qoralama |
| 2 | [Odam yozgan qoidalar bilan koʻrish](episodes/02_rule_based_seeing/index.uz.html) | Kadrlar farqi, oʻrtacha fon, Horn-Schunck 1981, Lucas-Kanade 1981 | Qoralama |
| 3 | [Maʼlumot bilan koʻrish](episodes/03_learning_to_see/index.uz.html) | Konvolyutsiya, C3D 2015, I3D·Kinetics 2017, softmax | Qoralama |
| 4 | [Har qanday videoni taniydigan mashina](episodes/04_video_transformer/index.uz.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | Qoralama |
| 5 | [Shovqin va oraliq kadrlar](episodes/05_noise_inbetween/index.uz.html) | Krossfeyd, RIFE 2022, SNR, DDPM aralashtirish | Qoralama |
| 6 | [Qoida bilan harakatlantirish](episodes/06_rule_based_motion/index.uz.html) | Kalit kadrlar, easing, toʻgʻri kinematika, harakat xarakteri | Qoralama |
| 7 | [Neyron tarmoq bilan harakatlantirish](episodes/07_neural_motion/index.uz.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | Qoralama · mahalliy Wan yaratish rejalashtirilgan |
| 8 | [Shovqindan videogacha](episodes/08_diffusion_video/index.uz.html) | DDPM 2020, latent diffusion 2022, CFG 2022, DiT 2023, Wan 2025 | Qoralama · mahalliy Wan yaratish rejalashtirilgan |

Har bobda **diagramma · bevosita ishlaydigan tajriba · grafik · haqiqiy koʻriladigan video (kod bilan yaratilgan)** boʻladi, oxirida esa ishga tushirish kodi · atamalar · taqqoslash notoʻgʻri boʻlgan joylar · adabiyot · oʻqituvchi uchun TIP · bilimlar indeksi · ontologiya va bibliografiya toʻplami bor.

## Papka

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## Mahalliy koʻrish

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## Qayta yaratish

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## Personajlar va manbalar

- Laboratoriya personajlari (Doktor, Haru, Tadqiqotchi, AbaBot, Sia, Moa) rasmi © Ahn Sangsun.
- Barcha qahramonlar 20 yoshli katta odamlar (Doktor — katta yoshli erkak). Laboratoriyaning umumiy yosh mezoni (teleekran darajasi) asos qilingan.
- Barcha videolar kod bilan yaratilgan; boshqa asar yoki real odamlarning videosi ishlatilmagan. Matndagi raqamlar namunaviy qiymatlar boʻlib, tools/ skriptlari bilan qayta hisoblanishi mumkin.

---

<a id="ru"></a>

# Машина, которая смотрит видео, и машина, которая его создаёт (movie_x_ai)

> Если обратить процесс распознавания видео, можно создавать видео.

Это серия из 9 эпизодов (0–8), объясняющая **распознавание** видео через правила (обработка сигналов, статистика) и глубокое обучение, а затем переворачивающая стрелку до **генерации**. Конечная цель — самим сделать видео, где персонажи лаборатории **Ха-ру, Сия и Моа** двигаются, на локальном компьютере (Wan 2.2).

Это видеочасть в той же схеме, что [Машина, которая слушает, и машина, которая создаёт звук (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/), публикуется через GitHub Pages.

- Публичный адрес (после настройки Pages): https://adminmrobo.github.io/movie_x_ai/index.ru.html
- Текст · Ан Сансун (генеральный директор M-Robo) · v0.1 (2026-12-19)

> **Локальный Wan — в планах.** Реальные видео эпизодов 7 и 8 будут сделаны локально на Wan 2.2 (RTX 5060 Ti 16GB). Пока публикуем принцип и видео, созданные кодом; когда появятся сгенерированные ролики, добавим их на те же места.

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Выбор: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, страница откроется на нём. Если вы пришли по адресу перевода, он откроется как есть.
- Добавьте в конец адреса `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы переводов имеют вид `имя.код-языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## Состав

| Эпизод | Название | Ключевые материалы | Статус |
|---|---|---|---|
| 0 | [Математика и статистика видео](episodes/00_math_stats/index.ru.html) | Функция положения, MAD, закон √k, цепи Маркова | Черновик |
| 1 | [Видео — это числа](episodes/01_video_is_numbers/index.ru.html) | BT.601, fps, исходный размер, ключевые кадры H.264 | Черновик |
| 2 | [Видеть по правилам, написанным человеком](episodes/02_rule_based_seeing/index.ru.html) | Разность кадров, фон по медиане, Horn-Schunck 1981, Lucas-Kanade 1981 | Черновик |
| 3 | [Видеть, обучаясь на данных](episodes/03_learning_to_see/index.ru.html) | Свёртка, C3D 2015, I3D·Kinetics 2017, softmax | Черновик |
| 4 | [Машина, которая узнаёт любое видео](episodes/04_video_transformer/index.ru.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | Черновик |
| 5 | [Шум и промежуточные кадры](episodes/05_noise_inbetween/index.ru.html) | Кроссфейд, RIFE 2022, SNR, смешивание DDPM | Черновик |
| 6 | [Движение по правилам](episodes/06_rule_based_motion/index.ru.html) | Ключевые кадры, easing, прямая кинематика, характер движения | Черновик |
| 7 | [Движение через нейросеть](episodes/07_neural_motion/index.ru.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | Черновик · локальный Wan в планах |
| 8 | [От шума к видео](episodes/08_diffusion_video/index.ru.html) | DDPM 2020, латентная диффузия 2022, CFG 2022, DiT 2023, Wan 2025 | Черновик · локальный Wan в планах |

В каждом эпизоде есть **диаграмма · интерактивный опыт · график · видео в действии (сделанное кодом)**, а в конце — код запуска, глоссарий, где аналогия врёт, список литературы, советы для преподавателя, указатель знаний и пакет онтологии и библиографии.

## Папка

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## Смотреть локально

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## Пересобрать

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## Персонажи и источники

- Изображения персонажей лаборатории (Доктор, Ха-ру, исследователь-дрозофила, АбаБот, Сия, Моа) © Ан Сансун.
- Все персонажи — взрослые (от 20 лет; Доктор — взрослый мужчина). Соблюдается общий для лаборатории уровень допустимого контента (как на телевидении).
- Все видео созданы кодом; чужие работы и видео реальных людей не использованы. Числа в тексте — примерные значения, их можно пересчитать скриптами из tools/.

---

<a id="vi"></a>

# Máy xem video, máy tạo video (movie_x_ai)

> Chạy ngược quá trình nhận ra video, ta có thể tạo ra video.

Loạt 9 tập (0~8) giải thích nguyên lý **nhận diện** video bằng quy tắc (xử lý tín hiệu, thống kê) và học sâu, rồi lật ngược mũi tên để đi đến **sinh tạo**. Mục tiêu cuối là tự tạo bằng máy cục bộ (Wan 2.2) video nhân vật phòng nghiên cứu **Haru, Sia và Moa chuyển động**.

Đây là phần video cùng khuôn với [Máy nghe âm thanh, máy tạo âm thanh (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/), công bố qua GitHub Pages.

- Địa chỉ công khai (sau khi cài Pages): https://adminmrobo.github.io/movie_x_ai/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · v0.1 (2026-12-19)

> **Wan chạy cục bộ dự kiến** — Video sinh thật ở tập 7·8 sẽ được tạo bằng Wan 2.2 cục bộ (RTX 5060 Ti 16GB). Hiện công bố trước phần thí nghiệm nguyên lý và video làm bằng code; khi có kết quả sinh tạo sẽ bổ sung vào cùng vị trí.

## Ngôn ngữ

Loạt này xem được bằng bản gốc tiếng Hàn và 6 bản dịch.

- Cách chọn: chọn ở hộp 🌐 Ngôn ngữ trên menu đầu trang hoặc ở biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng bản đó.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mãngônngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/movie_x_ai/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc

| Tập | Tiêu đề | Tài liệu chính | Trạng thái |
|---|---|---|---|
| 0 | [Toán và thống kê để đọc video](episodes/00_math_stats/index.vi.html) | Hàm vị trí, MAD, luật √k, chuỗi Markov | Bản nháp |
| 1 | [Video là con số](episodes/01_video_is_numbers/index.vi.html) | BT.601, fps, kích thước gốc, khung khóa H.264 | Bản nháp |
| 2 | [Nhìn bằng quy tắc do người viết](episodes/02_rule_based_seeing/index.vi.html) | Hiệu khung hình, nền trung vị, Horn-Schunck 1981, Lucas-Kanade 1981 | Bản nháp |
| 3 | [Nhìn bằng dữ liệu](episodes/03_learning_to_see/index.vi.html) | Tích chập, C3D 2015, I3D·Kinetics 2017, softmax | Bản nháp |
| 4 | [Máy nhận ra mọi video](episodes/04_video_transformer/index.vi.html) | Transformer 2017, ViViT 2021, VideoMAE 2022, CLIP 2021 | Bản nháp |
| 5 | [Nhiễu và khung chèn giữa](episodes/05_noise_inbetween/index.vi.html) | Crossfade, RIFE 2022, SNR, trộn DDPM | Bản nháp |
| 6 | [Chuyển động bằng quy tắc](episodes/06_rule_based_motion/index.vi.html) | Khung khóa, easing, động học thuận, tính cách chuyển động | Bản nháp |
| 7 | [Chuyển động bằng mạng nơ-ron](episodes/07_neural_motion/index.vi.html) | GAN 2014, VideoGAN 2016, MoCoGAN 2018 | Bản nháp · Wan chạy cục bộ dự kiến |
| 8 | [Từ nhiễu đến video](episodes/08_diffusion_video/index.vi.html) | DDPM 2020, khuếch tán tiềm ẩn 2022, CFG 2022, DiT 2023, Wan 2025 | Bản nháp · Wan chạy cục bộ dự kiến |

Mỗi tập có **sơ đồ · thí nghiệm tương tác · biểu đồ · video thực tế (làm bằng code)**, và cuối tập là code chạy · giải thích thuật ngữ · chỗ ví von sai · tài liệu tham khảo · mẹo cho người dạy · chỉ mục tri thức · gói bản thể học và thư mục.

## Thư mục

```
index.html              시리즈 목차 (GitHub Pages 첫 화면)
episodes/NN_*/          회차별 해설 HTML + epNN.js (외부 라이브러리 없이 동작)
video/                  회차별 '실제로 보는 영상' (tools/make_videos.py가 코드로 만든 mp4·jpg)
characters/             하루·시아·모아 영상 설계표 (motion_design.json)
tools/make_videos.py    영상 만들기 (numpy + OpenCV + ffmpeg, GPU 없음)
tools/wan/              로컬 Wan 2.2 제작 도구 (wan_local.py, 첫 시험 jobs)
build/                  페이지 빌드 (build.py, ep00~ep08.py 본문)
assets/                 공통 스타일·스크립트, 캐릭터 그림
notebooks/              Colab 노트북 (준비 중)
IMG_PROMPTS.md          표지 그림 요청문 (치비 화풍)
specs/gpt_jobs_covers.jsonl  표지 10장 GPT 작업 목록
```

## Xem trên máy

```bash
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/
```

## Tạo lại

```bash
pip install numpy opencv-python
python3 tools/make_videos.py     # video/*.mp4 (14개, 약 4초)
python3 build/build.py           # episodes/*/index.html, index.html
```

## Nhân vật và nguồn

- Tranh nhân vật phòng nghiên cứu (Tiến sĩ, Haru, Nhà nghiên cứu Ruồi giấm, AbaBot, Sia, Moa) © Ahn Sangsun.
- Mọi nhân vật đều là người trưởng thành 20 tuổi (Tiến sĩ là nam giới trưởng thành). Tuân theo tiêu chuẩn mức độ chung của phòng nghiên cứu (mức phát sóng).
- Tất cả video đều tạo bằng code; không dùng video của tác phẩm khác hay người thật. Các con số trong bài là giá trị ví dụ và có thể tính lại bằng các script trong tools/.
