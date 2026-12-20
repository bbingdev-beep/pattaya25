# pattaya25 — 나중에 해야 할 일 (Roadmap & Memo)

## 예약·운영 자동화
- [ ] **예약·입점 신청 실시간 담당자 알림 (텔레그램 봇 등)**
  - 새 전화번호 개통 후 봇 생성 → `.env.local` 연동 및 `/api/notify` 연결

## 디자인 & UX
- [ ] **밤문화 매거진 아티클 다크/네온 자동 전환**
  - 기본 사이트는 시안 A(클린 에디토리얼) 유지
  - 밤문화 테마(`nightlife` / `tonight`) 기사 진입 시에만 다크 & 네온 에디토리얼 모드로 자동 전환
- [ ] **매거진 전체 목록(`/magazine`) 페이지 및 통합 검색 추가**

## 콘텐츠 & 수익화 (오픈 이후)
- [ ] **5개 국어(`EN · TH · KR · JP · CN`) 매거진 대량 발행 및 업체 등록**
  - 업체/기사별 노출 언어(`visible_locales`) 필수 지정 유지
- [ ] **구글 애드센스(Google Ads) 신청 및 연결**
  - `NEXT_PUBLIC_ADSENSE_CLIENT_ID` 환경변수 설정만으로 즉시 광고 송출
  - 밤문화 기사는 `show_ads = false`로 광고 자동 제외 유지

## 배포 & 확장
- [x] **Vercel 배포 + 커스텀 도메인(`pattaya25.com`) 연결**
- [ ] **정식 오픈 시 검색엔진 허용 전환**: Vercel 환경변수에 `NEXT_PUBLIC_ALLOW_INDEXING=true` 추가 후 재배포 (현재는 `noindex, nofollow` + `robots.txt Disallow: /` 차단 상태)
- [ ] **Google Search Console / 네이버 서치어드바이저에 `/sitemap.xml` 등록**
- [ ] **관리자(`/admin`) 기능 점진적 확장 & 본인 이메일로 관리자 계정 교체**
- [ ] **실제 트래픽/수익화 본격화 시 Vercel Pro / Supabase Pro 전환 검토**
