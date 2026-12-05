# Phase 5: API Layer, Authentication & Networking

Welcome to Phase 5! In this module, you will learn how Klaro securely communicates with the backend REST API, handles JSON Web Tokens (JWT), and implements automatic **silent token refreshing**.

---

## 1. Network Architecture Overview

Instead of scattering `fetch()` calls across dozens of components, Klaro uses a **layered service architecture**:

```
┌───────────────────────────────────────────────────────────┐
│ Layer 1: UI Pages & Components (e.g. ProjectDetailPage)   │
└─────────────────────────────┬─────────────────────────────┘
                              │ calls high-level domain functions
┌─────────────────────────────▼─────────────────────────────┐
│ Layer 2: Domain API Modules (issues.api.ts, auth.api.ts)  │
└─────────────────────────────┬─────────────────────────────┘
                              │ uses configured HTTP client
┌─────────────────────────────▼─────────────────────────────┐
│ Layer 3: Central Axios Client (src/lib/api/client.ts)     │
│  - Request Interceptors: Injects Bearer JWT Token          │
│  - Response Interceptors: Auto Token Refresh on 401       │
└─────────────────────────────┬─────────────────────────────┘
                              │ sends HTTP payload over internet
┌─────────────────────────────▼─────────────────────────────┐
│ Layer 4: Backend REST API (Spring Boot / Node.js)          │
└───────────────────────────────────────────────────────────┘
```

---

## 2. Dissecting the Central Axios Client

Let's inspect [`src/lib/api/client.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/api/client.ts):

### Step 1: Base Configuration
```typescript
import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { STORAGE_KEYS } from '@/config/constants';

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL || '').trim();

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
  timeout: 120000, // 2 minutes timeout for long-running AI queries
});
```

---

### Step 2: The Request Interceptor (Injecting Bearer Token)
Before any HTTP request leaves the browser, this interceptor automatically adds the user's JWT access token:

```typescript
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 1. Retrieve the access token from storage
    const token = typeof window !== 'undefined' 
      ? localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) 
      : null;

    // 2. Attach Bearer token to Authorization header
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);
```

---

### Step 3: The 401 Auto-Refresh Dance (Response Interceptor)

This is one of the most critical security features in enterprise web applications. When an access token expires after 15 minutes, the server responds with `401 Unauthorized`. Instead of logging the user out and interrupting their work, the response interceptor automatically handles renewal:

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Component as React Component
    participant Interceptor as Axios Interceptor
    participant Backend as Backend Server

    User->>Component: Clicks "Save Issue"
    Component->>Interceptor: apiClient.post('/issues')
    Interceptor->>Backend: POST /issues (Expired Access Token)
    Backend-->>Interceptor: 401 Unauthorized!
    
    Note over Interceptor: Intercepts 401 Error<br/>Checks originalRequest._retry
    
    Interceptor->>Backend: POST /auth/refresh (Sends Refresh Token)
    Backend-->>Interceptor: 200 OK (New Access + Refresh Tokens)
    
    Note over Interceptor: Saves new tokens to localStorage<br/>Updates original request header
    
    Interceptor->>Backend: Retries original POST /issues (New Token)
    Backend-->>Interceptor: 201 Created (Success)
    Interceptor-->>Component: Returns Data Transparently!
    Component-->>User: "Issue saved successfully" (Zero disruption)
```

### Let's read the code for this flow:
```typescript
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Detect 401 Unauthorized and ensure we haven't already retried this request
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Prevent infinite retry loops!

      try {
        const refreshToken = typeof window !== 'undefined' 
          ? localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN) 
          : null;

        if (refreshToken) {
          // 1. Request new tokens from the server
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          const { accessToken, refreshToken: newRefreshToken } = response.data;

          // 2. Persist new tokens
          if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
            localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, newRefreshToken);
          }

          // 3. Update original request header with fresh access token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          }

          // 4. Re-execute the original request!
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // If refresh token has also expired (e.g., after 30 days), force logout
        if (typeof window !== 'undefined') {
          localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

---

## 3. The Modular Domain API Pattern

Each backend resource has its own dedicated TypeScript service module in [`src/lib/api/`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/api):

### Example: [`src/lib/api/projects.api.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/api/projects.api.ts)
```typescript
import { Project, CreateProjectRequest, UpdateProjectRequest } from '@/types/project.types';
import apiClient from './client';

export const projectsApi = {
  getUserProjects: async (): Promise<Project[]> => {
    const response = await apiClient.get<Project[]>('/projects');
    return response.data;
  },

  getProjectById: async (id: number): Promise<Project> => {
    const response = await apiClient.get<Project>(`/projects/${id}`);
    return response.data;
  },

  createProject: async (data: CreateProjectRequest): Promise<Project> => {
    const response = await apiClient.post<Project>('/projects', data);
    return response.data;
  },

  deleteProject: async (id: number): Promise<void> => {
    await apiClient.delete(`/projects/${id}`);
  },
};
```

---

## 4. UI Error Handling and Loading Pattern

In React components, always follow the **Triple-State Pattern** (`data`, `isLoading`, `error`):

```tsx
export default function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setIsLoading(true);
        const data = await projectsApi.getUserProjects();
        setProjects(data);
      } catch (err: any) {
        toast.error(err?.response?.data?.message || 'Failed to load projects');
      } finally {
        setIsLoading(false); // Guarantees loading spinner is turned off
      }
    };

    loadProjects();
  }, []);

  if (isLoading) return <LoadingSpinner />;
  if (projects.length === 0) return <EmptyStateMessage />;

  return (
    <div className="grid grid-cols-3 gap-6">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}
```

---

## 🎓 Phase 5 Interview Checkpoint

### Q1: What are Axios Interceptors and what do you use them for?
> **Answer**: Axios interceptors allow you to intercept HTTP requests or responses before they are handled by `then` or `catch`. We use Request Interceptors to dynamically inject Authorization Bearer tokens into request headers, and Response Interceptors for centralized error handling, logging, and automatic JWT token refresh on `401 Unauthorized` responses.

### Q2: Why store tokens in `localStorage` vs HttpOnly cookies?
> **Answer**: 
> - **HttpOnly Cookies**: Protected against Cross-Site Scripting (XSS) because JavaScript cannot read them, but susceptible to Cross-Site Request Forgery (CSRF) unless CSRF tokens or `SameSite=Strict` cookies are configured.
> - **Bearer Tokens in LocalStorage / Memory**: Ideal for cross-origin decoupled microservice architectures and mobile/SPA clients without domain cookie sharing issues, though the application must remain free of XSS vulnerabilities.

### Q3: How do you prevent infinite loops during JWT token refresh?
> **Answer**: By adding a boolean retry flag (e.g., `originalRequest._retry = true`) to the failed request configuration before calling the refresh endpoint. If the retried request fails with a 401 again, the interceptor detects `_retry === true`, skips the refresh attempt, clears storage, and redirects the user to the login screen.

---

👉 Next Step: Proceed to **[Phase 6: Deep Dive into Klaro's Core Features](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/learning-guide/PHASE_06_DEEP_DIVE_KLARO_FEATURES.md)**!
