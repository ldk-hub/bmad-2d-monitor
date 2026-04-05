# Architecture Design (Refined)

## 1. 기술 스택 (Confirmed)
픽셀 아트 가상 사무실 구현을 위해 다음 기술 스택을 확정합니다.

- **Frontend:** React 18+, TypeScript, Vite
- **Styling:** Tailwind CSS (레이아웃 및 오버레이 UI용)
- **2D Rendering Engine:** **Konva.js** (Canvas API 기반)
    - 캐릭터 및 타일맵 오브젝트 관리의 용이성 때문임.
    - **Sprite Animation:** 픽셀 아트 애니메이션 프레임 제어를 위해 `Konva.Sprite` 활용.
- **State Management:** **Zustand** (서버 상태 및 에이전트 위치/상태 실시간 동기화)
- **Real-time Sync:** **WebSocket** (에이전트 로그 및 상태 스트리밍용)

## 2. 시스템 구성도

```mermaid
graph TD;
    Client[Web Browser] --> UI[React Frontend];
    UI --> UI_Overlay[Overlay Info Panels / UI];
    UI --> Canvas[Konva.js Stage / Office Map];
    Canvas --> Sprites[Pixel Agent Sprites];
    UI --> State[Zustand Store];
    State <--> WS[WebSocket Connector];
    WS <--> Engine[BMAD Agent Engine];
```

## 3. 디렉토리 구조 룰
```
src/
 ├── assets/         # 픽셀 아트 이미지 및 스프라이트 시트
 ├── components/     # UI 패널, 버튼 등 오버레이 컴포넌트
 ├── features/       
 │    ├── office/    # Konva.js 관련 스테이지 및 레이어 로직
 │    └── agents/    # 에이전트 캐릭터 컴포넌트 및 애니메이션 로직
 ├── hooks/          # WebSocket 구독 및 상태 패칭 훅
 ├── store/          # Zustand 스토어 (에이전트 데이터 관리)
 ├── types/          # 에이전트 상태 및 맵 데이터 인터페이스
 └── utils/          # 좌표 계산, 스프라이트 헬퍼 등
```
