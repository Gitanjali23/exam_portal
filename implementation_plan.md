# 🚀 Full-Stack Exam Portal: Professional Implementation Blueprint

This document specifies the architectural design, database modeling, and execution strategy for the Exam Portal project. Designed for a **Senior Software Architect** review and **Interview Preparation**.

---

## 🏛️ 1. System Architecture & Request Flow

We leverage a stateless **Micro-monolith Architecture** using Spring Boot and React.

### 🖼️ High-Level Request Flow (Mermaid)
```mermaid
sequenceDiagram
    participant User as Student/Admin
    participant Frontend as React (SPA)
    participant Auth as Spring Security (JWT)
    participant Service as Business Logic
    participant DB as MySQL

    User->>Frontend: Action (e.g., Submit Exam)
    Frontend->>Auth: HTTP Request + Bearer Token
    Auth-->>Auth: Validate JWT & Extract Roles
    Auth->>Service: Auth Context (Authenticated)
    Service->>DB: Query/Update Data
    DB-->>Service: Return Data
    Service-->>Frontend: JSON Response
    Frontend-->>User: Update UI
```

---

## 🛠️ 2. Technology Stack & Design Decisions

| Component | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | React + Vite | Fast HMR, component reusability, and rich ecosystem for state handling. |
| **Styling** | Tailwind CSS | Utility-first approach for rapid, responsive UI development. |
| **Backend** | Spring Boot 3.x | Enterprise standard for Java; robust security and transaction management. |
| **Security** | JWT + Spring Security | Stateless authentication for horizontal scalability. |
| **Database** | MySQL | Relational data integrity (ACID) is critical for exam results. |
| **Build Tool** | Maven / NPM | Standard dependency management. |

---

## 📊 3. Database Modeling (ERD)

Strict relational schema to ensure 100% data consistency for educational records.

```mermaid
erDiagram
    USER ||--o{ RESULT : "attempts"
    EXAM ||--|{ QUESTION : "contains"
    EXAM ||--o{ RESULT : "recorded_as"
    
    USER {
        long id PK
        string username
        string password "BCrypt hashed"
        enum role "ADMIN, STUDENT"
        string email
    }
    
    EXAM {
        long id PK
        string title
        string description
        int timer_minutes
        int total_marks
        boolean is_active
    }
    
    QUESTION {
        long id PK
        long exam_id FK
        text content
        string option_a
        string option_b
        string option_c
        string option_d
        string answer_key
    }
    
    RESULT {
        long id PK
        long user_id FK
        long exam_id FK
        int marks_obtained
        datetime submitted_at
        string status "PASSED, FAILED"
    }
```

---

## 🔌 4. API Definition (REST Contract)

| Endpoint | Method | Role | Description |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Public | Create a new student account. |
| `/api/auth/login` | `POST` | Public | Authenticate & receive JWT. |
| `/api/admin/exams` | `POST` | Admin | Create a new exam category. |
| `/api/admin/questions` | `POST` | Admin | Add questions to a specific exam. |
| `/api/student/exams` | `GET` | Student | List all active exams. |
| `/api/student/exam/{id}` | `GET` | Student | Fetch questions (without answers). |
| `/api/student/submit` | `POST` | Student | Send answers for grading. |

---

## 🛡️ 5. Security & JWT Implementation

1.  **Statelessness**: No JSESSIONID. Every request is verified via the `Authorization: Bearer <token>` header.
2.  **Filter Chain**: Custom `JwtAuthenticationFilter` intercepts requests before reaching Controllers.
3.  **Role Hierarchy**: Using `@PreAuthorize("hasRole('ADMIN')")` at the method level for fine-grained access.
4.  **CORS**: Configured to allow requests only from the trusted frontend domain.

---

## 📅 6. Execution Roadmap (5 Phases)

### Phase 1: Inception (Backend Focused)
- Repository setup, Database configuration.
- Base Entities (User, Role).
- Spring Security + JWT generation logic.

### Phase 2: Core Admin Engine
- Exam and Question management APIs.
- Admin Dashboard UI (React).
- Integration testing for CRUD operations.

### Phase 3: Student Experience (Exam Room)
- Interactive Exam UI with a persistent timer (using `setInterval` + `useEffect`).
- Window event listeners to detect tab-switching (prevents cheating).
- Answer selection state management.

### Phase 4: Scoring & Analytics
- Background service for result calculation.
- Dynamic PDF/Report generation for results (Optional).
- Dashboard analytics (e.g., Average marks, Exam popularity).

### Phase 5: Hardening & Deployment
- Frontend/Backend optimization (Lazy loading, Caching).
- Unit testing (JUnit/Mockito) and Integration testing (Selenium/Postman).
- Environment setup (Dockerized MySQL & App).

---

## 🎓 7. Interview Masterclass (Architectural Insights)

### Q1: Why not use Firebase/MongoDB?
*   **Architect's Answer**: "Exam Portals require strong ACID properties. If a student submits an exam, we cannot risk a write failure due to eventual consistency. MySQL ensures that the Result and User transaction is atomic."

### Q2: How do you handle a server crash during an exam?
*   **Architect's Answer**: "I implement intermittent auto-saving. Every 30-60 seconds, the frontend sends a 'Draft Answer' payload to the backend. If the session breaks, the student can resume from the last saved state."

### Q3: How do you prevent JWT theft?
*   **Architect's Answer**: "Short expiration times (15-30 mins) and using HTTPS-only cookies for storage. Additionally, if high security is needed, we implement Refresh Token rotation."

---
*Blueprint by Antigravity - Senior Software Architect*
