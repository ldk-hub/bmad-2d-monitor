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

---

## ✨ AI MONITOR - 2D Pixel RPG Virtual Office

![AI Monitor Preview](public/assets/preview.png)

단순한 상태 모니터링 대시보드를 버리고, 생동감 넘치는 **16-bit 픽셀 아트 가상 오피스**로 탈바꿈했습니다.

### 🌟 Key Features
- **High-Fidelity Office Layout**: 직사각형으로 렌더링되던 가구를 실제 픽셀 아트 이미지 모델(나무 책상, 모니터, 화분 등)과 **Y-Sorting(깊이 정렬) 기법**을 통해 완전한 입체감을 가진 2.5D 오피스로 구현했습니다.
- **Sprite-Centric Engine**: 요원들은 60FPS로 극도로 부드럽게 돌아가는 Konva 자체 애니메이션 루프를 통해 호흡하고(`Idle`), 일하고(`Working`), 걷는(`Walking`) 등 유기적인 상태 변화를 보여줍니다.
- **Autonomous FSM AI**: 목적 없이 배회하던 요원들이 각자의 역할을 부여받아 책상에 가서 앉거나, 정수기로 커피를 마시러 가는 목적 지향적(Goal-Oriented) 이동을 수행합니다.
- **Always-On Dashboard**: 요원을 클릭해야만 볼 수 있던 정보들을 개편하여, 우측 뷰파인더(사이드바)에 4명의 모든 활동 내역(CPU/MEM/상태/Task/로그)을 **클릭 없이 실시간으로 동시에** 파악할 수 있도록 진정한 의미의 모니터링 패널로 업그레이드했습니다.
- **Chroma Background Removal**: 커스텀 이미지 로더를 구현하여 캐릭터 스프라이트에 포함된 무채색(체커보드) 패턴의 배경 픽셀만 수학적으로 추출하여 완벽하게 알파(투명) 처리하는 기법을 적용했습니다.

### 📚 References
- 캐릭터 애니메이션 및 픽셀 오피스 영감: [pablodelucca/pixel-agents](https://github.com/pablodelucca/pixel-agents)
