# Architecture
## 1. System architecture
```mermaid
flowchart LR
 U[Parent / Teacher / Mentor / Student / Admin] --> PWA[PWA client: UI + service worker]
 PWA <--> IDB[(IndexedDB queue + local cache)]
 PWA -- HTTPS JSON --> API[Express API: auth, role checks, validation]
 API --> DB[(Data store: JSON now, PostgreSQL planned)]
```
## 2. Module interaction
```mermaid
flowchart TB
 PT[1 Progress Tracker] -->|low scores| MM[2 Mentor Matching]
 PT -->|low scores| RH[3 Resource Hub recommendations]
 PT -->|alerts| N[Notifications]
 MM --> N
 RH --> N
 AC[4 Activities] --> N
 SD[5 Support Drop Box] -->|new request| N
 LB[6 Language Bridge] -->|announcement| N
 MC[Migrant continuity] --- PT
```
## 3. Auth and authorization flow
```mermaid
sequenceDiagram
 Client->>API: POST /api/login (user, password)
 API-->>Client: signed token (8 h, role inside)
 Client->>API: GET /api/state (Bearer token)
 API->>API: verify signature + expiry
 API-->>Client: state filtered by role (no health for Mentor/Student, no support requests for non-staff)
```
## 4. Offline synchronization flow
```mermaid
sequenceDiagram
 participant UI
 participant Q as IndexedDB queue
 participant API
 UI->>UI: apply change locally
 alt online
  UI->>API: POST /api/ops [op]
 else offline
  UI->>Q: store op (unique oid)
 end
 Note over UI: network returns
 UI->>Q: read all ops
 UI->>API: POST /api/ops [ops]
 API->>API: skip already-applied oid, validate each op
 API-->>UI: per-op results
 UI->>Q: clear, then reload server state
```
## 5. Data flow (support request)
```mermaid
flowchart LR
 S[Student form] --> V[Validate category/text/ref] --> R[(support table: anonymous flag, no identity if anonymous)]
 R --> ST[Staff dashboard: Teacher/Admin only]
 R --> T[Status lookup by reference: status only, no content]
```
## 6. ER diagram
```mermaid
erDiagram
 USERS ||--o{ CHILD_GUARDIANS : is
 CHILDREN ||--o{ CHILD_GUARDIANS : has
 CHILDREN ||--o{ SCORES : has
 CHILDREN ||--o{ OBSERVATIONS : has
 CHILDREN ||--o{ HEALTH_FOLLOWUPS : has
 CHILDREN ||--o{ SCHOOL_TRANSITIONS : has
 CHILDREN ||--o{ ATTENDANCE : has
 MENTORS ||--o{ SESSIONS : runs
 CHILDREN ||--o{ SESSIONS : attends
 RESOURCES ||--o{ SAVED_RESOURCES : saved_in
 ACTIVITIES ||--o{ REGISTRATIONS : has
 USERS ||--o{ NOTIFICATIONS : receives
 USERS ||--o{ SYNC_RECORDS : syncs
```
## 7. Tech stack and why
| Layer | Choice | Reason |
|---|---|---|
| Client | JS single page + PWA (React/Tailwind planned) | Installable, works offline on low-end phones |
| Server | Node + Express | Small, one language end to end |
| Store | JSON file now; PostgreSQL target | Zero setup for demo; relational integrity for real use |
| Auth | HMAC-signed tokens, scrypt password hash | No extra dependencies; replace with a managed identity service for production |
| Offline | Service worker + IndexedDB | Standard PWA approach |
