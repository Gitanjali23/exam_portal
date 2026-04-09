# 🚀 Frontend Engineering Guide: Exam Portal Architecture

## 1. Project Initialization: React + Vite
The first step is moving away from modern "bloat" and choosing a fast, modern build tool.

*   **Command:** `npm create vite@latest my-exam-portal -- --template react`
*   **Why Vite over Create React App (CRA)?**
    *   **Speed:** Vite uses native ES modules in the browser, meaning it doesn't need to rebuild the entire bundle when you change a file (HMR is nearly instant).
    *   **Low Overhead:** Vite is "unopinionated," giving us a cleaner project starting point without hidden configuration.
    *   **Modern Tooling:** It uses `esbuild` (written in Go) which is 10-100x faster than traditional JS-based bundlers like Webpack.

---

## 2. Styling Foundation: Tailwind CSS
We will use a utility-first approach to ensure our design is consistent and performant.

*   **Setup Steps:**
    1.  Install dependencies: `npm install -D tailwindcss postcss autoprefixer`.
    2.  Init config: `npx tailwindcss init -p`.
    3.  Configure `tailwind.config.js` to scan our source files.
    4.  Add `@tailwind` directives to our `index.css`.
*   **Why Tailwind?**
    *   **Zero CSS Bloat:** It purges unused styles in production, resulting in tiny CSS files.
    *   **Design Tokens:** It enforces a design system (spacing, colors) through class names, preventing "creative" (and inconsistent) CSS from different developers.

---

## 3. Navigation: React Router DOM
An Exam Portal needs to behave like a multi-page app while maintaining SPA performance.

*   **Structure:** We wrap the application in `BrowserRouter` and use `Routes`/`Route` to map URLs to specific page components.
*   **Why React Router?**
    *   **SPA Experience:** It allows us to switch views without reloading the browser page, preserving the state (like a running exam timer).
    *   **Guards:** It allows us to implement **Protected Routes**, ensuring a student cannot access the Admin dashboard by simply typing the URL.

---

## 4. Ideal Folder Structure (The "Screaming" Architecture)
The project structure should tell you what the app does just by looking at the folder names.

*   `src/components/`: **Reusable UI Atoms.** Buttons, Inputs, Modals. These don't have business logic.
*   `src/pages/`: **Functional Views.** The high-level "Screens" (Login, Dashboard). They coordinate components.
*   `src/services/`: **API Layer.** All Axios/Fetch calls live here. Pages don't talk to the DB directly; they call a service.
*   `src/context/`: **Global State.** For `AuthContext` (User info) and `ExamContext` (current answers).
*   `src/layouts/`: **Structural Wrappers.** Sidebar + Navbar layouts that wrap different sets of pages.

---

## 5. Core Page Breakdown
*   **Login/Register:** Form-heavy pages with validation logic (using libraries like React Hook Form).
*   **Dashboard:** An overview showing "Available Exams" and "Past Results" cards.
*   **Exam Room:** The most complex page. Contains a **Question Card**, **Question Navigator** (sidebar), and a **Sticky Timer**.
*   **Result Page:** Post-exam breakdown with score charts and status indicators.

---

## 6. Component Design Strategy
Everything is a component, but not every component is the same.

*   **Strategy:** We build **Stateless UI Components** (reusable) and **Smart Container Components** (data-aware).
*   **Why Component-Based?**
    *   **DRY (Don't Repeat Yourself):** Change the `PrimaryButton` once, and it updates across 15 pages.
    *   **Testability:** Small, isolated components are easier to test using tools like Vitest or Jest.

---

## 7. Responsive Styling Strategy
An Exam Portal must work on tablets (common in schools) and desktops.

*   **Strategy:** Utilize Tailwind’s **Mobile-First** prefixes (`md:`, `lg:`).
*   **Implementation:** We ensure the sidebar "collapses" into a hamburger menu on smaller screens so the question text takes the full width.

---

## 8. Common Beginner Mistakes
*   **Passing Props too Deep:** Avoid "Prop Drilling." Use Context for data that 5+ nested components need.
*   **Logic in UI:** Putting API calls directly in `useEffect` inside a component. (Keep it in `services/`).
*   **Not Cleaning Up Timers:** Forgetting to clear a `setInterval` when the exam component unmounts, leading to memory leaks.

---

## 9. Interview Notes (Senior Revision)

*   **Why Vite?** Focus on "Native ESM" and "Cold boot speed."
*   **Why Tailwind?** Focus on "Maintainability" and "Atomic CSS."
*   **Why React Router?** Focus on "Declarative Routing" and "Client-side state persistence."
*   **Why React?** Focus on the **Virtual DOM** (reconciliation) and the massive ecosystem for enterprise support.

---

## 10. Authentication UI (Login & Register)

### Overview
Authentication is the entry point of the application. It ensures data privacy and enables role-based access control (RBAC).
*   **Purpose:** To verify user identity and authorize access to restricted features (e.g., student dashboard, exam room).
*   **Flow:** The user is redirected here if unauthenticated. Post-login, they are routed to the Dashboard.

### Pages Required
*   **Login Page:** Entry for existing users.
*   **Register Page:** Onboarding for new students.

### UI Structure (Atomic Design)
*   **Login Page:**
    *   Centered card layout for visual focus.
    *   `Email` and `Password` inputs with real-time feedback.
    *   Primary `Login` button (full-width).
    *   Secondary navigation link to the Register page.
*   **Register Page:**
    *   Added `Name` field for profile personalization.
    *   Email, Password, and Confirmation inputs.
    *   Primary `Register` button.
    *   Back-navigation to Login for existing users.

### Component Breakdown
*   **`InputField` (Reusable):** Handles label, type (text/password), and validation error states.
*   **`Button` (Stateless):** Controlled by standard props for labeling and click handlers.
*   **`AuthCard` (Wrapper):** A shared container component providing consistent glassmorphism effects, shadows, and padding.

### Routing Plan
*   `/` → Maps to the **Login** component.
*   `/register` → Maps to the **Register** component.

### Styling Strategy (Tailwind CSS)
*   **Layout:** Use `flex items-center justify-center` on a full-height container.
*   **Theming:** Utilize `shadow-lg`, `rounded-lg`, and consistent `p-6` or `p-8` for the authentication cards.
*   **Responsive:** Transition from a full-width mobile view to a compact fixed-width tablet/desktop card.

### UX Enhancements
*   **Focus States:** Use indigo/blue ring effects for active inputs.
*   **Hover States:** Subtle scaling or shadow intensification on buttons.
*   **Error States:** Reserved space for error messages to prevent layout shifts.

### Future Integration Notes
*   **Backend Sync:** Will connect to Spring Boot REST endpoints.
*   **JWT Management:** Use secure cookie storage or `localStorage` for the Bearer token.
*   **Validation:** Implementation of client-side validation using Zod or Yup.

---

## 11. Phase 2: Core Features (Frontend)

### Overview
This phase marks the transition from structural foundations to building the primary value-driving features of the portal. It focuses on the student's operational journey: viewing available assessments, interacting with the exam engine, and processing real-time feedback.

### Dashboard UI
The Dashboard serves as the mission control for the user post-authentication.
*   **Structure:** Utilizes the `BaseLayout` which provides a persistent `Navbar` (profile stats) and `Sidebar` (navigation).
*   **Elements:** 
    *   **Welcome Area:** Contextual greeting based on current user state.
    *   **Exam Feed:** A sorted list of assigned assessments.
    *   **Activity Snippets:** Quick-view cards for recent scores and system alerts.

### Exam Listing (Card-Based UI)
To avoid overwhelming the user, exams are presented as discrete, actionable units.
*   **`ExamCard` Component:** 
    *   Visual metadata: Title, Description, and Estimated Duration.
    *   Action: A primary "Start Exam" button that initiates the assessment session.
*   **Layout:** Responsive CSS Grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) with adaptive spacing.

### Question Rendering Engine
The core interaction loop occurs in the **Exam Room**.
*   **`QuestionCard` Component:** Renders the question text alongside a dynamic list of `Option` (radio-style) components.
*   **Atomicity:** Only one question is visible at a time to reduce cognitive load.
*   **Navigation:** Responsive footer containing "Previous" and "Next" controls, with "Submit" appearing only on the final index.

### Timer Functionality
Ensures academic integrity and session control.
*   **UI:** Fixed or sticky countdown timer positioned at the top of the interface.
*   **Logic:** 
    *   **Auto-Submit:** Triggers the submission payload automatically when the clock hits zero.
    *   **Urgency feedback:** Color transitions (e.g., Indigo → Rose) when less than 10% of time remains.

### State Management Strategy
The exam state is volatile and requires strict tracking within the `ExamProvider` or local state:
*   `currentIndex`: Tracks exact position in question array.
*   `answers`: A dictionary/map of `{ questionId: selectedOptionId }`.
*   `timeLeft`: Integer representing remaining seconds.

### UX Considerations
*   **Session Persistence:** Prevent accidental browser refresh through "BeforeUnload" event listeners.
*   **Immediate Feedback:** Highlighting selected options immediately to confirm user intent.
*   **Accessibility:** Keyboard navigation support for selecting options and moving between questions.

### Future Integration Notes
*   **REST Integration:** Fetching individual exam payloads using dynamic IDs (`/api/exams/{id}`).
*   **Real-time Payloads:** Sending answer telemetry to the Spring Boot backend to ensure data safety mid-exam.

---
*Created by Antigravity - Senior Frontend Engineer & Instructor*
