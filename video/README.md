# video — 실제로 보는 영상

모두 `tools/make_videos.py`가 numpy·OpenCV·ffmpeg로 만든 영상입니다(480×270, 24fps, 3~4초). 캐릭터 그림은 assets/chars의 연구실 식구 그림을 씁니다. 7·8회차의 실제 생성 영상(로컬 Wan 2.2)은 결과가 나오면 `video/wan/`에 더할 예정입니다.

| 파일 | 회차 | 내용 |
|---|---|---|
| ep00_dot · ep00_diff | 0 | 원을 도는 하루와 위치 곡선 · 프레임 차이 |
| ep01_fps · ep01_codec | 1 | 6/12/24fps 비교 · 바뀐 블록 |
| ep02_detect · ep02_flow | 2 | 프레임 차이·배경 빼기 · 광학 흐름 화살표 |
| ep03_actions | 3 | 손 흔들기·걷기·점프 막대 인형 |
| ep04_mask | 4 | 조각 75% 가리기 |
| ep05_interp · ep05_noise | 5 | 섞기 대 옮기기 · 잡음 더하고 빼기 |
| ep06_easing · ep06_rig | 6 | 세 사람의 이징 · 관절 두 개짜리 팔 |
| ep07_latent | 7 | 잠재 공간 걷기(생성기 흉내) |
| ep08_denoise | 8 | 잡음에서 하루가 나타나는 과정(정답을 아는 지우개로 흉내) |
