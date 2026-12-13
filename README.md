# 하루벌룬 (Haru. EVENT BALLOON) — 공식 홈페이지

지인분 풍선사업 **하루벌룬 (Haru. EVENT BALLOON)** 의 공식 홈페이지입니다.
정적 사이트(HTML/CSS/JS)라서 별도 빌드 없이 열거나, GitHub Pages·Netlify 등에 그대로 올릴 수 있습니다.

- **라이브** : https://haruballoon.github.io/
- **저장소** : https://github.com/haruballoon/haruballoon.github.io

## 구조

```
haru-balloon/
├── index.html            # 전체 페이지 (히어로 / 브랜드 / 포트폴리오 / 주문 / 문구 / 수령 / 문의)
├── css/style.css         # 디자인 (크림·아이보리·베이지 + 다크 브라운 + 로즈베이지·골드)
├── js/main.js            # 필터, 라이트박스(사진·영상), 문구 복사, 모바일 메뉴, 스크롤 등장
├── assets/
│   ├── img/              # 웹용 이미지 (로고, 히어로, 갤러리 g01~g23, 어바웃)
│   ├── video/            # 포트폴리오 영상 (웹 최적화 MP4 + 포스터 JPG)
│   ├── favicon.svg
│   └── (원본 보관, 배포 제외) post/ · gallery/ · logo_original.png · profile_litt.jpg
└── screenshots/          # 검수용 화면 캡처 (배포 제외)
```

## 포트폴리오 영상 (2026-12-13 추가)

인스타그램 `@haru.balloon` 의 하이라이트·릴스에서 내려받아 웹용으로 다시 인코딩한 영상입니다.
외부 핫링크 없이 `assets/video/` 에 로컬 저장했습니다. (H.264 + AAC, `-movflags +faststart`, 720px 폭)

| 파일 | 분류 | 내용 | 길이 |
|---|---|---|---|
| `hwangap.mp4` | 환갑 · 칠순 | 환갑 하이라이트 · 골드베이지 레터링 (인생의 60부터) | 7초 |
| `proposal.mp4` | 프로포즈 | 프로포즈 하이라이트 · 실버하트 + WILL YOU MARRY ME 세팅 | 15초 |
| `proposal-diy.mp4` | 프로포즈 | 신혼집 셀프(DIY) 프로포즈 세팅 릴스 | 45초 |
| `doljan.mp4` | 풍선케이크 · 꽃다발 | 첫돌 모노톤 풍선케이크 (블랙·실버·화이트) | 15초 |

- 각 영상의 `*.jpg` 는 라이트박스 포스터(첫 화면)이고, `proposal-diy-card.jpg` 는 카드 썸네일용으로
  영상의 레터박스 부분을 잘라낸 이미지입니다.
- 영상을 추가하려면 `assets/video/이름.mp4` 와 `이름.jpg`(포스터)를 넣고, `index.html` 갤러리에
  아래 형태의 카드를 추가합니다.

```html
<button class="card card-video reveal" data-cat="propose"
        data-video="assets/video/이름.mp4" data-poster="assets/video/이름.jpg"
        data-title="제목" data-sub="설명 · 영상">
  <img src="assets/video/이름.jpg" alt="영상 설명" loading="lazy" />
  <span class="card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
  <span class="card-cap"><b>제목</b><i>설명 · 영상</i></span>
</button>
```

## 확인된 실제 정보 (사이트에 반영됨)

| 항목 | 값 |
|---|---|
| 카카오톡 채널 문의 | http://pf.kakao.com/_BUfSX/chat |
| 인스타그램 | https://www.instagram.com/haru.balloon |
| 리틀리 | https://litt.ly/haru.balloon |
| 수령 | 김포시 풍무동 픽업 · 퀵 / 전국 택배 |
| 체공 | 코팅풍선 5일 이상, 일반 헬륨풍선 8시간 내외 |

> 스마트스토어 링크는 2026-12-13 요청에 따라 사이트에서 **완전히 삭제**했습니다.

## 꼭 지킨 것

- **단가표·가격은 어디에도 노출하지 않습니다.** 비용 관련 문의는 "1:1 맞춤 제작 · 카카오톡 개별 안내"로 안내합니다.
  (가격이 적힌 인스타 영상은 포트폴리오에서 제외했습니다.)
- 모든 사진·영상은 인스타그램·리틀리에서 내려받아 `assets/` 에 로컬 저장했습니다. 외부 CDN 핫링크 없음.

## 수정 방법

- **사진 교체**: `assets/img/gNN.jpg` 파일을 같은 이름으로 바꾸면 됩니다. 카드의 제목·설명은 `index.html` 의
  `<button class="card" data-cat="..." data-title="..." data-sub="...">` 부분에서 고칩니다.
  `data-cat` 값은 `baekil`(백일·첫돌) / `anni`(아기 기념일) / `cake`(풍선케이크·꽃다발) / `deco`(상차림·장식) /
  `hwangap`(환갑·칠순) / `propose`(프로포즈) 입니다.
- **문구 추가**: `index.html` 의 `.ppanel` 안에 `<li><button class="chip" data-copy="문구">문구</button></li>` 를 추가합니다.
- **링크**: 카카오톡 채널 주소가 바뀌면 `http://pf.kakao.com/_BUfSX/chat` 을 전체 치환하세요.
- **폰트**: Google Fonts (Noto Serif KR / Cormorant Garamond / Noto Sans KR) 를 불러옵니다.

## 배포

GitHub Pages (`main` 브랜치 루트)로 배포되어 있습니다. 수정 후 아래처럼 올리면 1~2분 안에 반영됩니다.

```bash
git add . && git commit -m "수정 내용" && git push
```

## 남은 작업 (지인분 확인 후)

1. 로고·사업자 정보(상호·대표자·사업자번호·주소)를 푸터에 정식 표기할지 결정
2. 환갑·프로포즈 **사진**도 확보되면 갤러리에 사진 카드 추가 (지금은 영상 카드로 들어가 있습니다)
3. 도메인(예: haruballoon.co.kr) 연결 희망 시 GitHub Pages 사용자 지정 도메인 설정
