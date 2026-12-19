# 영상을 보는 기계, 영상을 만드는 기계 (movie_x_ai)

> 영상을 알아보는 과정을 거꾸로 돌리면 영상을 만들 수 있다.

영상 **인식**의 원리를 규칙 기반(신호처리·통계)과 딥러닝으로 설명하고, 그 화살표를 뒤집어 **생성**까지 따라가는 9회차(0~8) 시리즈입니다. 최종 목표는 연구실 캐릭터 **하루·시아·모아가 움직이는 영상**을 로컬 컴퓨터(Wan 2.2)로 직접 만드는 것입니다.

[소리를 듣는 기계, 소리를 만드는 기계 (voice_x_ai)](https://adminmrobo.github.io/voice_x_ai/)와 같은 틀의 영상 편이며, GitHub Pages로 공개합니다.

- 공개 주소(Pages 설정 후): https://adminmrobo.github.io/movie_x_ai/
- 글 · 안상선 ((주)M-Robo 대표) · v0.1(2026-12-19)

> **로컬 Wan 제작 예정** — 7·8회차의 실제 생성 영상은 로컬 Wan 2.2(RTX 5060 Ti 16GB)로 만들 예정입니다. 지금은 원리 실험과 코드로 만든 영상으로 먼저 공개하고, 생성 결과가 나오면 같은 자리에 더합니다.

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
