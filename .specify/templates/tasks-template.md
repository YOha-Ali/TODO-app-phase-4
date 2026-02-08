---

description: "Task list template for feature implementation"
---

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

<!-- 
  ============================================================================
  IMPORTANT: The tasks below are SAMPLE TASKS for illustration purposes only.
  
  The /sp.tasks command MUST replace these with actual tasks based on:
  - User stories from spec.md (with their priorities P1, P2, P3...)
  - Feature requirements from plan.md
  - Entities from data-model.md
  - Endpoints from contracts/
  
  Tasks MUST be organized by user story so each story can be:
  - Implemented independently
  - Tested independently
  - Delivered as an MVP increment
  
  DO NOT keep these sample tasks in the generated tasks.md file.
  ============================================================================
-->

# Tasks: [FEATURE NAME]

**Input**: Design documents from `/specs/[###-feature-name]/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Phase 1: Environment Setup

- [ ] T001: Install and configure Minikube
- [ ] T002: Install and configure kubectl, Helm, and any required AI tools (Gordon, kagent)
- [ ] T003: Pull existing application code from source control

---

## Phase 2: Backend Deployment

### Dockerization
- [ ] T004: [US1] Use Gordon to create a Dockerfile for the backend application
- [ ] T005: [US1] Build the backend Docker image and push it to a local registry

### Helm Chart
- [ ] T006: [US1] Create a new Helm chart for the backend service
- [ ] T007: [US1] Create Kubernetes Deployment manifest for the backend
- [ ] T008: [US1] Create Kubernetes Service manifest for the backend
- [ ] T009: [US1] Configure environment variables and secrets for the backend

---

## Phase 3: Frontend Deployment

### Dockerization
- [ ] T010: [US2] Use Gordon to create a Dockerfile for the frontend application
- [ ] T011: [US2] Build the frontend Docker image and push it to a local registry

### Helm Chart
- [ ] T012: [US2] Create a new Helm chart for the frontend service
- [ ] T013: [US2] Create Kubernetes Deployment manifest for the frontend
- [ ] T014: [US2] Create Kubernetes Service manifest for the frontend
- [ ] T015: [US2] Create Kubernetes Ingress resource for the frontend

---

## Phase 4: Deployment and Verification

- [ ] T016: Deploy the backend Helm chart to Minikube
- [ ] T017: Deploy the frontend Helm chart to Minikube
- [ ] T018: Verify that both frontend and backend services are running correctly
- [ ] T019: Verify that the application is accessible via the Ingress
- [ ] T020: Run any specified smoke tests or validation checks
