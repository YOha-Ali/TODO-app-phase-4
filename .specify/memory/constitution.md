<!--
Sync Impact Report:
Version change: 1.0.0 -> 1.1.0
Modified principles: All principles have been updated to reflect the new focus on deployment automation.
Added sections: None
Removed sections: None
Templates requiring updates:
- .specify/templates/plan-template.md (pending)
- .specify/templates/spec-template.md (pending)
- .specify/templates/tasks-template.md (pending)
Follow-up TODOs: None
-->
# Todo Chatbot Deployment Constitution

## Core Principles

### I. Purpose
Create all Kubernetes, Docker, and Helm automation for deploying a full-stack Todo Chatbot app (already built in Phase 2 & 3) to Minikube.

### II. Immutability of Application Logic
Do NOT modify existing application logic from Phase 2 or Phase 3.

### III. Deployment Artifacts Only
Only produce deployment-related artifacts.

### IV. Strict Workflow
Follow strict Spec → Plan → Tasks → Implementation workflow.

### V. AI-Generated Containerization
All containerization and K8s manifests must be AI-generated (no manual coding). Use the following AI tools:
- Docker AI Agent (Gordon)
- kubectl-ai
- kagent

### VI. Helm-Based Deployments
Use Helm charts for both frontend and backend deployments.

### VII. Minikube as the Target Environment
Ensure the final system runs fully on Minikube locally.

## Governance

This constitution governs the deployment automation phase of the Todo Chatbot project. All development and deployment activities must adhere to these principles. Amendments to this constitution require a documented proposal and approval from the project owner.

**Version**: 1.1.0 | **Ratified**: 2026-02-05 | **Last Amended**: 2026-02-05