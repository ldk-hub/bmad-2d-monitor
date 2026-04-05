# bmad-2d-monitor
AI 하네스 엔지니어링과 BMAD 방법론이 적용된 **픽셀 아트 가상 사무실(Pixel-Art Virtual Office)** 에이전트 모니터링 툴입니다.

## 🚀 Environment & Setup

본 프로젝트는 자율형 AI 주도 개발(AI-Driven Development)을 체계적으로 진행하기 위해 다음 인프라가 사전 구성되어 있습니다:

1. **BMAD 스캐폴딩 (`_bmad/`, `docs/`)**
   - 공식 `bmad-method` 모듈 초기화 완료.
   - [docs/PRD.md](docs/PRD.md) 및 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)를 통해 **Pixel-Art 시뮬레이션** 중심의 문서 기반 개발 체계 구축.

2. **Harness Engineering (`.agent/workflows/`)**
   - AI 에이전트 전용 자가 치유(Self-Correction) 피드백 루프 제공.
   - `ci-check.md`를 통한 자동 검증 시스템 구축.

3. **CI/CD Pipeline (`.github/workflows/ci.yml`)**
   - GitHub Actions 기반의 자동 빌드 및 테스트 파이프라인 탑재.

## 📊 Project Progress (BMAD Lifecycle)

현재 프로젝트는 **Phase 3 (Solutioning)**을 마치고 구현 준비를 완료했습니다.

- **Phase 1 & 2 (Analysis & Planning):** [docs/PRD.md](docs/PRD.md) 작성 완료. 픽셀 아트 비주얼 컨셉 확정.
- **Phase 3 (Solutioning):** 
    - [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) 확정 (Konva.js, Zustand, WebSocket 채택).
    - [epics.md](_bmad-output/planning-artifacts/epics.md) 에픽 및 스토리(1.1~2.2) 설계 완료.
    - [Readiness Report](_bmad-output/planning-artifacts/implementation-readiness-report.md) 결과: **GO (Ready for Implementation)**.

## 🛠️ Main Tech Stack
- **Frontend:** React 18, TypeScript, Vite
- **2D Engine:** Konva.js (Canvas API wrapper)
- **State:** Zustand (Real-time sync)
- **Styling:** Tailwind CSS
