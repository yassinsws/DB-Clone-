# TrapAlert Ecosystem Documentation

## 1. Executive Summary

**TrapAlert** is a specialized behavioral observability tool designed to detect, record, and report accessibility barriers and user frustration in real-time. Unlike traditional analytics that track *what* users do (clicks, views), TrapAlert tracks *how hard* it is for them to do it.

It is particularly focused on **Digital Accessibility (a11y)**, identifying patterns like keyboard traps, rage clicks, and focus loops that disproportionately affect users with disabilities.

The ecosystem consists of three distinct components:
1.  **TrapAlert SDK (Client)**: The "invisible observer" running on the user's browser.
2.  **TrapAlert Server (Backend)**: The central hub that receives, processes, and stores reports.
3.  **Admin Dashboard (UI)**: The interface for developers to view replays, snapshots, and struggle scores.

---

## 2. Architecture & Communication Flow

```mermaid
sequenceDiagram
    participant User
    participant SDK as TrapAlert SDK (Client)
    participant Server as TrapAlert Server
    participant DB as Database/Storage
    participant Admin as Admin Dashboard

    Note over SDK: Passive Monitoring
    User->>SDK: Interacts (Tab, Click, Type)
    SDK->>SDK: Heuristic Engine Analysis
    
    rect rgb(255, 240, 240)
        Note over SDK: Frustration Detected
        SDK->>SDK: Struggle Score > 100
        SDK->>User: Opens Sidebar (Suggestion)
    end
    
    User->>SDK: Clicks "Record Feedback"
    SDK->>User: Records Screen + Mic + DOM
    
    User->>SDK: Clicks "Stop & Send"
    SDK->>Server: POST /feedback (Multipart)
    Note right of SDK: Payload: Video, DOM Snapshot, Metadata, Score
    
    Server->>DB: Store Video & Metadata
    Server-->>SDK: 200 OK
    
    Admin->>Server: GET /reports
    Server->>Admin: Return JSON Data
```

### Component Breakdown

#### A. TrapAlert SDK (The Observer)
*   **Location**: `DB-Clone` (Client Website)
*   **Role**: Passive behavioral analysis.
*   **Core Logic**:
    *   **StruggleScore**: A counter (0-100) that decays over time. If it fills up, the user is "struggling."
    *   **BehaviorEngine**: Detects specific patterns (HEURISTICS).
    *   **Shadow DOM UI**: A sidebar that injects itself only when needed, ensuring it doesn't break the host site's styles.
*   **Communication**: Sends data to `https://trap-alert-server.vercel.app/feedback`.

#### B. TrapAlert Server (The Hub)
*   **Location**: `TrapAlertServer` (Backend)
*   **Role**: Ingestion and Storage.
*   **Responsibilities**:
    *   Receives `multipart/form-data` uploads.
    *   Saves video files (likely to cloud storage).
    *   Saves DOM snapshots and frustration metadata to a database.
    *   Authenticates Tenants via `tenantId`.

#### C. Admin Dashboard (The Lens)
*   **Location**: `trap-alert-dashboard`
*   **Role**: Visualization.
*   **Responsibilities**:
    *   Connects to the Server to fetch reports.
    *   Plays back user struggle sessions.
    *   Highlights the exact DOM element where the user got stuck.

---

## 3. Detailed Heuristics (The "Why")

The heart of TrapAlert is the **BehaviorEngine**, which translates raw events into "Frustration Points."

### 1. The "Dead-End Tab"
*   **Pattern**: User presses partial `Tab` 15+ times without changing focus or context.
*   **Meaning**: The user is likely trapped in a focus loop or a hidden element.
*   **Accessibility Impact**: Critical for screen reader and keyboard-only users.

### 2. Rage Clicking
*   **Pattern**: 5+ clicks within 2 seconds on the same element.
*   **Meaning**: The user expects something to be interactive, but it isn't (or it's broken).
*   **Detection**: Differentiates between "Static Text" (Confusing UI) and "Buttons" (Broken Code).

### 3. Efficiency Ratio
*   **Formula**: `Unique Elements Focused / Total Focus Events`
*   **Threshold**: `< 0.25` (Low Efficiency)
*   **Meaning**: The user is cycling through the same small group of elements over and over, unable to find the exit or next step.

### 4. The "U-Turn"
*   **Pattern**: Navigation sequence `A -> B -> C -> B -> A`.
*   **Meaning**: The user went down a path, realized it was wrong, and backtracked.
*   **Scoring**: Occasional U-turns are ignored (grace period), but repeated ones trigger high frustration scores.

### 5. Input Abandonment
*   **Pattern**: Focus input -> Type < 3 chars -> Delete/Clear -> Leave.
*   **Meaning**: The user started a form but gave up immediately (e.g., "Oh, they require a phone number? Never mind.").

---

## 4. Integration Guide (DB Clone)

To connect the three pieces:

1.  **Initialize SDK**:
    In the client app (`index.tsx`), we initialize the SDK with the Tenant ID.
    ```javascript
    new TrapAlert({
      tenantId: import.meta.env.VITE_TRAPALERT_TENANT_ID,
      collectorEndpoint: 'https://trap-alert-server.vercel.app'
    });
    ```
2.  **Environment Variables**:
    *   `VITE_TRAPALERT_TENANT_ID`: The unique key linking the Client to your Dashboard account.
3.  **Deployment**:
    *   When the app builds, Vite bundles the `trapalert_lib` (Vanilla JS) into the React app.
    *   The SDK wakes up on page load and starts listening efficiently (using `MutationObserver` and passive event listeners).

---

## 5. Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the Environment Variable:
   Create a `.env` file with your tenant ID:
   ```
   VITE_TRAPALERT_TENANT_ID=your_id_here
   ```
3. Run the app:
   ```bash
   npm run dev
   ```
