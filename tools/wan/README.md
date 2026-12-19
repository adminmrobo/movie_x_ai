# tools/wan — 로컬 Wan 2.2 제작 도구 (제작 예정)

- `wan_local.py` — 로컬 ComfyUI(Wan 2.2, 포트 8190)로 영상 만들기. 파이썬 표준 라이브러리만 씁니다.
  - `--engine 5b`(기본): TI2V-5B, 글만(T2V)·첫 그림(I2V), 24fps 121장, 20걸음, cfg 5
  - `--engine 14b`: I2V-A14B fp8 + 4걸음 가속 LoRA, 16fps 81장, cfg 1
- `first_test_jobs.jsonl` — 첫 시험(하루 5B 3개 + 14B 2개). 첫 그림은 로컬 이미지 라이브러리의 L0377·L1361.

```bat
python wan_local.py first_test_jobs.jsonl --dry-run
python wan_local.py first_test_jobs.jsonl --limit 1 --fast
python wan_local.py first_test_jobs.jsonl
python wan_local.py first_test_jobs.jsonl --engine 14b
```

설치 안내는 프로젝트 문서 'Wan2.2 영상환경 설치 인수인계'에 있습니다. 결과가 나오면 7·8회차 페이지와 `video/wan/`에 더합니다.
