# Pocket Wisdom

**동물의 숲** 감성의 명언수첩 웹앱입니다. 애니메이션 명언 20개를 무작위로 보여 주며, 게임 대화창 UI와 무인도 배경을 결합했습니다.

- **Developer:** HJ
- **Repository:** [leehaejin02/goorm-20260527-pocket-wisdom](https://github.com/leehaejin02/goorm-20260527-pocket-wisdom)

## 주요 기능

- **무작위 명언** — 페이지 로드 시 1개 표시, ▼/♥ 버튼으로 다른 명언으로 교체 (직전과 동일 항목 제외)
- **출처 표시** — 캐릭터명 + 작품명 (`wisdom20.md` / `quotes.js` 동기화)
- **동물의 숲 테마** — 대화창 말풍선, 이름 태그(잭슨·미애·애플 스타일), Nook 잎 아이콘
- **다크 모드** — ☀️/🌙 토글, `localStorage`에 테마 저장
- **히어로 배경** — `assets/BackRFF2.jpg` 무인도 일러스트

## 기술 스택

- HTML5
- CSS3 (CSS Variables, Flexbox, `object-fit`)
- Vanilla JavaScript (빌드 도구 없음)

## 프로젝트 구조

```
Study-20260527_pocket-wisdom/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 레이아웃·테마·ACNH UI
├── js/
│   ├── quotes.js       # 명언 20개 데이터
│   └── app.js          # 랜덤 선택·렌더·테마·장면 전환
├── assets/
│   └── BackRFF2.jpg    # 히어로 배경 이미지
├── wisdom20.md         # 명언 원본 (마크다운)
└── README.md
```

## 실행 방법

### 1. 브라우저에서 바로 열기

`index.html`을 더블클릭해 엽니다.

### 2. 로컬 서버 (권장)

```bash
npx serve -l 5171
```

브라우저에서 [http://localhost:5171](http://localhost:5171) 접속

## 데이터 수정

명언을 바꿀 때는 **`wisdom20.md`**와 **`js/quotes.js`**를 같은 내용으로 맞춰 주세요.

```javascript
{
  id: 1,
  text: "명언 텍스트",
  character: "캐릭터명",
  animation: "작품명"
}
```

## 디자인 참고

| 요소 | 설명 |
|------|------|
| 대화 UI | 모여봐요 동물의 숲 대화창 (크림 말풍선, 이름 태그, ▼/♥) |
| 장면 | 명언 ID에 따라 3가지 스타일 순환 (사무실 / 절벽 / 잔디) |
| 배경 | BackRFF2 하단 무인도 구체 중심 크롭 |

## 개발·오류 수정 이력

### MVP 구축

- `wisdom20.md` 20개 명언 → `quotes.js` 배열화
- HTML/CSS/JS 정적 웹앱 구성
- 레퍼런스 기반 다이얼로그 UI 및 무작위 명언 로직

### 디자인 개선

- Wii/XP/스티커 스타일 → **동물의 숲 대화창** 테마로 전환
- 잭슨·미애·애플 레퍼런스에 맞춘 이름 태그 색상 및 ▼/♥ 버튼
- **다크 모드** 추가 (`data-theme`, localStorage, 깜빡임 방지 head 스크립트)

### 히어로 배경 (BackRFF)

| 문제 | 원인 | 해결 |
|------|------|------|
| 동물이 안 보임 | `object-position`이 하늘 쪽, 과한 하단 스크림 | 초점을 주민 구간으로 조정 |
| 하늘만 보임 | 이미지 하단 고정 + 과도 확대로 **잔디만** 노출 | `object-fit: cover` + `object-position` 비율 조정 |
| 머리 잘림 / 구도 불균형 | `contain`·`bottom` 앵커 혼용 | `aspect-ratio` 고정, `--hero-focus-y`로 중하단 초점 |
| PC에서 줄무늬·빈 배경 | 장면 레이어 비활성화 후 배경 공백 | 라이트 모드 하늘·풀밭 그라데이션 복구 |
| BackRFF2 전환 후 구도 어긋남 | 세로형·이중 구체 이미지에 이전 초점(42%) 유지 | 배경을 **BackRFF2.jpg**로 변경, 초점 **80~86%** (하단 무인도) |

### 최종 배경

- **`assets/BackRFF2.jpg`** — 하단 플레이어·주민이 있는 무인도 구체가 보이도록 설정

## 라이선스·에셋

- 게임 UI는 **모여봐요 동물의 숲** 스타일을 **참고**한 학습용 MVP입니다.
- 배경·명언 데이터는 교육 프로젝트 범위에서 사용합니다.

---

Made with care for goorm study · **HJ**
