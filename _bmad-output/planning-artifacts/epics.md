---
stepsCompleted:
  - step-01-validate-prerequisites
  - step-02-design-epics
  - step-03-create-stories
inputDocuments:
  - docs/PRD.md
  - docs/ARCHITECTURE.md
---

# bmad-2d-monitor - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for bmad-2d-monitor, decomposing the requirements from the PRD and the creative direction of a Pixel-Art Virtual Office into implementable stories.

## Requirements Inventory

### Functional Requirements

- FR1: 관리자는 픽셀 아트 기반의 가상 사무실 환경에서 각 에이전트(PM, Architect, Dev, QA) 캐릭터가 자신의 구역(Desk, Meeting Room 등)에서 활동하는 모습을 볼 수 있다.
- FR2: 에이전트의 상태에 따라 픽셀 애니메이션이 변경된다. (예: 개발 중일 땐 타이핑 모션, 기획 중일 땐 화이트보드 앞 모션, 대기 중엔 휴식 모션 등)
- FR3: 에이전트들 사이의 협업(동기화)이 일어날 때, 캐릭터들이 회의실로 모이거나 서로에게 다가가는 시각적 연출이 제공된다.
- FR4: 특정 에이전트 캐릭터나 책상을 클릭하면, 해당 에이전트가 현재 처리 중인 구체적인 "Task Log"와 "생성 중인 코드/문서"를 팝업 패널로 확인할 수 있다.

### NonFunctional Requirements

- NFR1: 성능 최적화를 위해 불필요한 React DOM 리렌더링을 최소화해야 한다.
- NFR2: 수많은 모니터링 노드 동작을 위한 2D 렌더링 최적화 로직이 포함되어야 한다.

### Additional Requirements

- 전역 설정: React 18+, TypeScript, Vite
- 스타일링/상태 관리: Tailwind CSS, Zustand (또는 React Query)
- 2D 렌더링 스택: HTML5 Canvas API 또는 Konva.js 채택
- 실시간 통신 스택: WebSocket 혹은 SSE 도입
- 디자인 에셋: 픽셀 아트 스타일의 캐릭터 및 오피스 가구/배경 에셋 활용

### UX Design Requirements

N/A

### FR Coverage Map

- FR1: Epic 1 - 가상 사무실 맵 렌더링
- FR2: Epic 1 - 에이전트 캐릭터 애니메이션
- FR3: Epic 2 - 협업 시각화 및 이동 로직
- FR4: Epic 2 - 상세 정보 팝업 및 알림

## Epic List

### Epic 1: 픽셀 아트 가상 사무실 구축 및 기본 에이전트 애니메이션
픽셀 아트 스타일의 사무실 맵을 렌더링하고, 각 에이전트 캐릭터들이 상태에 맞는 기본 애니메이션을 수행하며 실시간 위치/상태를 유지합니다.
**FRs covered:** FR1, FR2

### Epic 2: 에이전트 협업 연출 및 상세 정보 관제 패널
에이전트 간의 상호작용(이동, 회의)을 시각화하고, 클릭 시 상세 로그 및 아티팩트 정보를 보여주는 UI를 완성합니다.
**FRs covered:** FR3, FR4

## Epic 1: 픽셀 아트 가상 사무실 구축 및 기본 에이전트 애니메이션

### Story 1.1: 타일맵 기반 가상 사무실 배경 렌더링
As a 시스템 관제 관리자,
I want 픽셀 아트로 그려진 가상의 사무실 배경을 볼 수 있기를 원하며,
So that 각 에이전트들이 일할 수 있는 구역(책상, 회의실 등)이 구분되기를 바랍니다.

**Acceptance Criteria:**
- **Given** 사용자가 대시보드에 접근했을 때
- **When** 화면이 로드되면
- **Then** 64x64 혹은 32x32 타일 기반의 오피스 맵이 Canvas 중앙에 렌더링되어야 한다.
- **And** 최소 4개의 전용 데스크 구역과 1개의 공용 회의실 구역이 시각적으로 구분되어야 한다.

### Story 1.2: 픽셀 캐릭터 스프라이트 및 상태별 애니메이션 구현
As a 시스템 관제 관리자,
I want 에이전트들이 단순히 멈춰있는 이미지가 아니라 실제로 작업하거나 고민하는 애니메이션을 보여주기를 원하며,
So that 에이전트의 '살아있는' 활동 상태를 직관적으로 느끼고 싶습니다.

**Acceptance Criteria:**
- **Given** 에이전트 노드가 맵에 배치될 때
- **When** 에이전트의 현재 상태(Working, Idle, Thinking)가 주어지면
- **Then** 상태에 맞는 픽셀 아트 스프라이트 시트(Sprite Sheet) 애니메이션이 재생되어야 한다.
- **And** 초당 프레임 수(FPS)는 픽셀 아트의 느낌을 살려 적절히(예: 8~12fps) 조정되어야 한다.

### Story 1.3: 실시간 상태값에 따른 애니메이션 토글 엔진
As a 시스템 관제 관리자,
I want 에이전트의 서버 상태값이 변함에 따라 실제 캐릭터의 동작이 실시간으로 바뀌기를 원하며,
So that 실제 워크플로우 진행 상황과 화면이 100% 동기화되기를 바랍니다.

**Acceptance Criteria:**
- **Given** 외부(WebSocket/Mock)로부터 특정 에이전트의 상태 코드가 변경되어 내려올 때
- **When** 상태 변경 값이 전역 상태(Zustand)에 반영되면
- **Then** 즉각적으로 해당 캐릭터의 캔버스 애니메이션 루프가 새로운 상태의 스프라이트로 교체되어야 한다.

## Epic 2: 에이전트 협업 연출 및 상세 정보 관제 패널

에이전트 간의 상호작용을 시각화하고 심층적인 모니터링 정보를 제공하는 단계입니다.

### Story 2.1: 에이전트 간 협업 시각화 (이동 및 집결 연출)
As a 시스템 관제 관리자,
I want 에이전트들이 협업(회의 등)을 시작할 때 캐릭터가 지정된 회의 공간으로 이동하는 모습을 보고 싶으며,
So that 여러 에이전트가 어떤 프로세스를 함께 처리 중인지 직관적으로 이해하고 싶습니다.

**Acceptance Criteria:**
- **Given** 두 명 이상의 에이전트 상태가 'Meeting' 혹은 'Collaborating'으로 변경될 때
- **When** 해당 에이전트 캐릭터들의 좌표값이 공용 회의실(Meeting Room) 구역으로 업데이트되면
- **Then** 캐릭터는 현재 위치에서 목표 위치까지 매끄러운 이동 애니메이션(Tween/Lerp)을 보여주어야 한다.
- **And** 회의실에 도착하면 캐릭터들은 서로를 마주 보는 방향으로 정렬되어야 한다.

### Story 2.2: 에이전트 상세 로그 및 아티팩트 관제 패널 UI
As a 시스템 관제 관리자,
I want 특정 에이전트 캐릭터나 데스크를 클릭했을 때 해당 에이전트의 상세 활동 정보를 보고 싶으며,
So that 문제가 발생하거나 진행 상황을 정밀하게 확인해야 할 때 즉각적인 데이터를 얻고 싶습니다.

**Acceptance Criteria:**
- **Given** 관리자가 맵 상의 특정 캐릭터 혹은 작업 구역을 클릭했을 때
- **When** 선택된 에이전트 정보가 활성화되면
- **Then** 화면 측면 혹은 중앙에 상세 정보 패널(Overlay UI)이 나타나야 한다.
- **And** 패널 내부에는 해당 에이전트의 현재 작업 로그(Task Log), 생성 중인 산출물(Artifacts) 링크, 현재 심박수/CPU 점유율(가상 데이터) 등이 표시되어야 한다.
- **And** 패널은 닫기 버튼 혹은 외부 영역 클릭 시 사라져야 한다.
