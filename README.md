# Access Review Supplier Governance Platform

## The Problem
Supplier access can persist beyond a valid business need when review campaigns lack evidence standards, remediation controls, and accountable closure.

## The Solution
This service governs supplier access reviews. Access governors launch campaigns, reviewers certify access evidence, operators remediate access when necessary, and closure only follows a completed decision path.

## Live Demo & Tech Stack
The LAN health endpoint is available at `http://0.0.0.0:27900/health`. The implementation uses Node.js, Express, Vitest, GitHub Actions, and access review governance.

## Local Setup & Run Instructions
```bash
npm install
npm test
npm start
curl http://127.0.0.1:27900/health
```

## System Documentation (Mermaid.js)
### System Architecture Diagram
```mermaid
flowchart LR
  Governor[Access Governor] --> Service[Access Review Governance Service]
  Reviewer[Access Reviewer] --> Service
  Operator[Access Operator] --> Service
  Service --> Registry[Review Campaign Registry]
```
### Entity-Relationship Diagram (ERD)
```mermaid
erDiagram
  REVIEW_CAMPAIGN ||--o{ AUDIT_EVENT : produces
  REVIEW_CAMPAIGN { string id string supplier string subjectId string state }
  AUDIT_EVENT { string id string action string actor }
```
### Data Flow Diagram
```mermaid
flowchart TD
  Launch[Launch Review] --> Decide[Certify or Remediate]
  Decide --> Close[Close Review]
  Close --> Audit[Record Event]
```
### Use Case Diagram
```mermaid
flowchart LR
  Governor[Access Governor] --> Launch[Launch Review]
  Reviewer[Access Reviewer] --> Certify[Certify Access]
  Operator[Access Operator] --> Remediate[Remediate Access]
  Governor --> Close[Close Review]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant G as Access Governor
  participant S as Governance Service
  participant R as Access Reviewer
  G->>S: Launch access review
  R->>S: Submit certification evidence
  S-->>R: Return review state
```

## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

