# Phase 2: TypeScript Interfaces & End-to-End Data Flow

Welcome to Phase 2! In this module, you will master **TypeScript in React** and understand how **Interfaces** create contract-driven data flow across the entire Klaro frontend.

---

## 1. Why TypeScript with React?

JavaScript is dynamically typed, meaning errors like `undefined is not a function` or accessing `user.profile.avatar` when `user` is null happen at runtime in the user's browser.

**TypeScript gives you Compile-Time Safety:**
- Catches typos and bugs before you even run the code.
- Provides autocomplete / Intellisense in your IDE.
- Enforces strict contracts between what the backend sends and what UI components expect.

---

## 2. What is an Interface? (`interface` vs `type`)

An **Interface** in TypeScript is a syntactical contract that defines the structure or shape that an object must follow.

```typescript
// Definition of an Interface
export interface User {
  id: number;
  email: string;
  fullName: string;
  avatarUrl?: string; // Optional property (marked by ?)
  role: 'ROLE_USER' | 'ROLE_ADMIN'; // Union literal type
  createdAt: string;
}
```

### `interface` vs `type` Cheat Sheet:
| Feature | `interface` | `type` |
| :--- | :--- | :--- |
| **Best used for** | Object models, DTOs, Component Props | Unions, Primitives, Tuples, Utility Types |
| **Extensibility** | Supports `extends` and declaration merging | Combines via intersections (`&`) |
| **Klaro Convention** | We use `interface` for entities & DTOs ([`src/types/`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/types)) | We use `type` for status enums & utility aliases |

---

## 3. Klaro's Core Domain Interfaces

Let's examine how types are organized in Klaro:

### 1. Issue Types: [`src/types/issue.types.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/types/issue.types.ts)

```typescript
export type IssueStatus = 'TO_DO' | 'IN_PROGRESS' | 'DONE';
export type IssuePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type IssueType = 'BUG' | 'FEATURE' | 'TASK' | 'IMPROVEMENT';

// The Full Issue Entity returned by the backend
export interface Issue {
  id: number;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  type: IssueType;
  projectId: number;
  creatorId: number;
  assigneeId?: number;
  creator?: {
    id: number;
    fullName: string;
    email: string;
    avatarUrl?: string;
  };
  assignee?: {
    id: number;
    fullName: string;
    email: string;
    avatarUrl?: string;
  };
  labels: string[];
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

// Request Payload when creating a new issue
export interface CreateIssueRequest {
  title: string;
  description: string;
  status?: IssueStatus;
  priority: IssuePriority;
  type: IssueType;
  projectId: number;
  assigneeId?: number;
  labels?: string[];
  dueDate?: string;
}
```

---

## 4. End-to-End Data Flow Pipeline

How does a single interface connect from the backend database all the way to a pixel on the user's screen?

```
[ Backend REST API (Spring/Node) ]
               ⬇️ sends JSON { id: 1, title: "Fix Auth Bug", status: "TO_DO" ... }
[ Axios HTTP Client (src/lib/api/issues.api.ts) ]
               ⬇️ Promise<Issue> (Typed API Service)
[ React Page State (useState<Issue[]>) ]
               ⬇️ issues state in ProjectDetailPage
[ React Component Props (KanbanCardProps) ]
               ⬇️ passes issue={issue}
[ Rendered UI Element (<div>{issue.title}</div>) ]
```

### Trace the Connection Step-by-Step:

#### Step 1: The API Service Layer uses the Type
In [`src/lib/api/issues.api.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/api/issues.api.ts):
```typescript
import { Issue, CreateIssueRequest } from '@/types/issue.types';
import apiClient from './client';

export const issuesApi = {
  // Returns a typed Promise of Issue array
  getProjectIssues: async (projectId: number): Promise<Issue[]> => {
    const response = await apiClient.get<Issue[]>(`/projects/${projectId}/issues`);
    return response.data;
  },

  // Accepts typed payload and returns typed Issue
  createIssue: async (data: CreateIssueRequest): Promise<Issue> => {
    const response = await apiClient.post<Issue>('/issues', data);
    return response.data;
  },
};
```

#### Step 2: The React Page consumes the API with typed State
In [`src/app/(dashboard)/projects/[id]/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/projects/%5Bid%5D/page.tsx):
```tsx
// State explicitly typed as a map of Issue arrays
const [columns, setColumns] = useState<Record<string, Issue[]>>({
  TO_DO: [],
  IN_PROGRESS: [],
  DONE: [],
});

const fetchProjectIssues = async () => {
  setIsLoadingIssues(true);
  try {
    const data: Issue[] = await issuesApi.getProjectIssues(projectId);
    
    // Grouping issues by status into columns
    const grouped: Record<string, Issue[]> = {
      TO_DO: data.filter(i => i.status === 'TO_DO'),
      IN_PROGRESS: data.filter(i => i.status === 'IN_PROGRESS'),
      DONE: data.filter(i => i.status === 'DONE'),
    };
    
    setColumns(grouped);
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoadingIssues(false);
  }
};
```

#### Step 3: Props are passed to Child Components
```tsx
interface KanbanItemProps {
  issue: Issue;
  onSelect: (issue: Issue) => void;
}

export function KanbanIssueCard({ issue, onSelect }: KanbanItemProps) {
  return (
    <div onClick={() => onSelect(issue)} className="p-3 bg-[#1e1e24] rounded-lg">
      <span className="text-xs text-blue-400 font-semibold">{issue.type}</span>
      <h4 className="text-sm font-medium text-white">{issue.title}</h4>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs text-gray-400">{issue.priority}</span>
        {issue.assignee && (
          <span className="text-xs text-gray-300">{issue.assignee.fullName}</span>
        )}
      </div>
    </div>
  );
}
```

---

## 5. Generics in TypeScript: What is `<T>`?

Generics allow you to write reusable code that works with any data type while maintaining full type safety.

### Generic API Wrapper Example:
In [`src/types/api.types.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/types/api.types.ts):

```typescript
// Generic standard API response
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T; // T will be replaced with whatever type you pass!
  timestamp: string;
}
```

**Usage:**
- `ApiResponse<User>` -> `{ success: true, data: User, timestamp: '...' }`
- `ApiResponse<Issue[]>` -> `{ success: true, data: Issue[], timestamp: '...' }`
- `ApiResponse<Project>` -> `{ success: true, data: Project, timestamp: '...' }`

---

## 6. Typing Event Handlers in React

When handling DOM events in React, TypeScript provides built-in event types:

```tsx
// 1. Form Submission Event
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault(); // Prevents browser page refresh
  login(email, password);
};

// 2. Input Change Event
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setEmail(e.target.value); // e.target.value is typed as string
};

// 3. Mouse Click Event
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  e.stopPropagation(); // Stops bubbling up
  openModal();
};
```

---

## 🎓 Phase 2 Interview Checkpoint

### Q1: What are TypeScript Generics and why do we use them in API calls?
> **Answer**: Generics allow functions, classes, and interfaces to take types as parameters (e.g., `apiClient.get<T>(url)`). This lets us write a single, reusable HTTP client that returns properly typed responses (`Promise<User>`, `Promise<Issue[]>`) without resorting to the unsafe `any` type.

### Q2: What is the difference between `interface` and `type` in TypeScript?
> **Answer**: `interface` is primarily designed for defining object shapes and supports declaration merging and inheritance via `extends`. `type` (type aliases) is more versatile and can represent primitives, unions (`'A' | 'B'`), tuples, and mapped types.

### Q3: How does TypeScript improve team productivity and software quality?
> **Answer**: It provides immediate compile-time validation, self-documenting codebases through strict contracts (DTOs and component props), and eliminates common runtime errors such as accessing undefined properties or passing the wrong parameter types.

---

👉 Next Step: Proceed to **[Phase 3: Next.js 15 App Router Architecture](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/learning-guide/PHASE_03_NEXTJS_APP_ROUTER_ARCHITECTURE.md)**!
