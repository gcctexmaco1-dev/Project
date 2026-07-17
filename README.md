# Invariz - Unified IT Workspace

Invariz is a custom mobile application built with React Native (Expo) that unifies the capabilities of both **Now Mobile** (Employee Self-Service) and **ServiceNow Agent** (IT Fulfiller Workspace) into a single, cohesive application.

## Features

### Role-Based Access
Users can log in as either an **Employee** or an **Agent**. The app dynamically routes the user to the appropriate workspace based on their role, utilizing `expo-router` for file-based routing.

### Employee Workspace (Now Mobile)
* **Home Dashboard**: Quick actions, active items summary, and global search.
* **Service Catalog**: Browse and request hardware, software, and IT services.
* **My Requests**: Track the status of active IT incidents and requests. Create new issues easily.
* **Knowledge Base**: Search and view IT knowledge articles to self-serve issues.
* **Approvals**: Review and approve/reject pending items.
* **Virtual Agent**: Chat UI for automated IT support.

### Agent Workspace (ServiceNow Agent)
* **Agent Dashboard**: Real-time KPI metrics (Unassigned tickets, SLA breaches, My Open Work).
* **Incident Queue**: Filterable list of tickets optimized for fulfillers.
* **Ticket Detail**: View incident details, track SLAs via progress bars, and manage the activity stream.
* **Work Notes**: Add internal work notes directly from the mobile app.

## Architecture

* **Framework**: React Native with Expo (`expo-router` for navigation).
* **UI/Theming**: React Native Paper (Material Design 3) using the custom "Invariz" brand colors.
* **State Management**: Zustand (Auth state, UI state).
* **Data Fetching**: TanStack Query (React Query) for caching and optimistic updates.
* **Service Layer**: A robust Repository Pattern (`ServiceRegistry`) that seamlessly switches between Mock datasets (for local development) and real ServiceNow REST APIs based on environment variables.

## Getting Started

### Prerequisites
* Node.js (v18+)
* Expo CLI

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure Environment:
   Create a `.env` file in the root directory:
   ```
   EXPO_PUBLIC_USE_MOCK=true
   EXPO_PUBLIC_API_BASE_URL=https://your-instance.service-now.com/api
   ```
3. Run the application:
   ```bash
   npx expo start
   ```
   Press `a` for Android, `i` for iOS, or `w` for Web.

## Switching to Real ServiceNow APIs
To connect the app to a real ServiceNow instance:
1. Set `EXPO_PUBLIC_USE_MOCK=false` in your `.env` file.
2. Update `EXPO_PUBLIC_API_BASE_URL` to your instance URL.
3. Ensure the Authentication layer (`authStore.ts` and `apiClient.ts`) is configured with proper OAuth 2.0 or Basic Auth credentials.
