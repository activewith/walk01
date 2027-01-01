# 워크 커맨더 (Walk Commander)

스스로 걷는 견습 지휘관 부대가 빛의 관문에 닿도록 길을 만드는 퍼즐 게임. 혼자 하기 11스테이지, 협동 8개, 대결 지도 3개(AI·한 기기 2인·온라인 2인).

- 주소: https://walk01.activewith.net (GitHub Pages, `main` 브랜치 최상위 폴더, 빌드 과정 없음)
- 캐릭터·배경 그림: `activewith/rts01`(X Commander)의 `art/sp/`를 줄여 쓴 것

| 파일 | 내용 |
|---|---|
| `sim.js` | 규칙 엔진. 정수만 쓰고 난수가 없어 같은 명령이면 어느 기기에서나 결과가 같다. 진영 특성은 `FAC` |
| `levels.js` | 스테이지(`STAGES`)와 대결 지도(`ARENAS`). `sol`은 검증된 풀이 |
| `ai.js` | AI 상대 |
| `art.js` | 그림 |
| `net.js` | 온라인 연결. Claude 안은 실시간 방, 밖은 PeerJS(WebRTC) + Metered 중계(rts01과 같은 무료 계정, 월 500MB 공유) |
| `main.js` | 화면·입력·소리·진행. 방장이 명령 순서를 정하고 상대가 그대로 재생한다 |
| `vendor/` | PeerJS 1.5.5 (MIT) |
| `tools/test.js` | 모든 스테이지가 풀리는지, 협동이 둘 다 필요한지, AI 대전 확인 |
| `tools/fair.js` | 진영별 승률 측정 |

규칙(`sim.js`)이나 지도(`levels.js`)를 바꾸면 `node tools/test.js`를 돌리고, 온라인으로 함께 하는 두 기기는 모두 새로고침해야 한다.
