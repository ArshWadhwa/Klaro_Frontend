# Phase 6: Deep Dive into Klaro's Core Features

Welcome to Phase 6! In this module, we will trace the **end-to-end execution path** of the four most impressive features in Klaro, breaking down every component, state transition, and API exchange.

---

## 🔐 Feature 1: The Authentication & Route Protection Lifecycle

```
[ User enters /login ] 
      ⬇️
[ Enters email & password ] 
      ⬇️
[ authApi.login() returns { accessToken, refreshToken, user } ] 
      ⬇️
[ authStore.setTokens() & authStore.setUser() ]
      ⬇️
[ router.push('/dashboard') ]
      ⬇️
[ DashboardClientLayout mounts -> verifies token -> renders shell ]
```

### 1. Form Submission & State Update:
In [`src/app/(auth)/login/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28auth%29/login/page.tsx):
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const data = await authApi.login({ email, password });
    
    // 1. Update Zustand global auth store
    setTokens(data.accessToken, data.refreshToken);
    setUser(data.user);
    
    toast.success(`Welcome back, ${data.user.fullName}!`);
    // 2. Client-side navigation to dashboard
    router.push('/dashboard');
  } catch (error: any) {
    toast.error(error?.response?.data?.message || 'Login failed');
  } finally {
    setIsLoading(false);
  }
};
```

### 2. The Route Guard in `DashboardClientLayout`:
In [`src/app/(dashboard)/dashboard-client-layout.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/dashboard-client-layout.tsx#L30-L46):
```tsx
useEffect(() => {
  const checkAuth = async () => {
    const accessToken = localStorage.getItem('accessToken');
    
    // Case 1: Token exists in localStorage but state was cleared on page reload
    if (accessToken && !isAuthenticated) {
      try {
        await fetchCurrentUser(); // Re-hydrates user profile from backend
      } catch (error) {
        router.push('/login');
      }
    } 
    // Case 2: No token at all -> Redirect to login
    else if (!isAuthenticated && !accessToken) {
      router.push('/login');
    }
    
    setIsChecking(false);
  };

  checkAuth();
}, [isAuthenticated, router, fetchCurrentUser]);
```

---

## 📋 Feature 2: The Interactive Drag-and-Drop Kanban Board

Klaro uses `@dnd-kit/core` and `@dnd-kit/sortable` to create a smooth, accessible Kanban issue board in [`src/app/(dashboard)/projects/[id]/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/projects/%5Bid%5D/page.tsx).

### 1. Data Structure: Grouping by Status Column
```typescript
const [columns, setColumns] = useState<Record<IssueStatus, Issue[]>>({
  TO_DO: [],
  IN_PROGRESS: [],
  DONE: [],
});
```

### 2. Drag & Drop Event Handler Flow:
When a user drags an issue card from `TO_DO` to `IN_PROGRESS`:

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Board as Kanban Board (@dnd-kit)
    participant State as React State (columns)
    participant API as issuesApi.updateIssueStatus

    User->>Board: Drags Issue #101 to IN_PROGRESS column
    Board->>Board: Detects onDragEnd({ active, over })
    
    Note over State: 1. Optimistic Update:<br/>Move item locally in React state immediately!
    Board->>State: setColumns(newGroupedColumns)
    State-->>User: UI updates in 0ms (Card appears in new column)
    
    Note over API: 2. Background Sync
    Board->>API: issuesApi.updateIssueStatus(101, 'IN_PROGRESS')
    
    alt API Success
        API-->>Board: 200 OK
        Board-->>User: Optional toast ("Issue moved")
    alt API Fails
        API-->>Board: Network Error
        Board->>State: Rollback to previous columns state
        Board-->>User: toast.error("Failed to move issue. Rolling back.")
    end
```

### 3. The Implementation Code:
```tsx
const handleDragEnd = async (event: DragEndEvent) => {
  const { active, over } = event;
  if (!over) return;

  const issueId = Number(active.id);
  const newStatus = over.id as IssueStatus; // Target column status

  // 1. Snapshot previous state for rollback
  const previousColumns = { ...columns };

  // 2. Perform Optimistic Update locally
  const activeIssue = Object.values(columns)
    .flat()
    .find((i) => i.id === issueId);
  if (!activeIssue || activeIssue.status === newStatus) return;

  // Move issue to target column
  setColumns((prev) => ({
    ...prev,
    [activeIssue.status]: prev[activeIssue.status].filter((i) => i.id !== issueId),
    [newStatus]: [...prev[newStatus], { ...activeIssue, status: newStatus }],
  }));

  // 3. Persist change to backend
  try {
    await issuesApi.updateIssueStatus(issueId, newStatus);
  } catch (error) {
    // 4. Rollback if network call fails
    setColumns(previousColumns);
    toast.error('Failed to update issue status');
  }
};
```

---

## 🤖 Feature 3: RAG (Retrieval-Augmented Generation) Document AI Chat

Klaro allows users to upload PDF/DOCX project specifications and chat with them using AI.

```
[ User uploads file ] 
      ⬇️ FormData upload
[ Backend extracts chunks & creates vector embeddings ] 
      ⬇️ Indexing Status: READY
[ User asks: "What is the sprint deadline according to page 4?" ]
      ⬇️ useDocumentChat hook
[ Backend retrieves relevant vector chunks + sends to LLM ]
      ⬇️ AI Response
[ Rendered with Markdown, Code Syntax Highlighting & LaTeX ]
```

### 1. Document Upload with `FormData`:
In [`src/lib/api/documents.api.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/api/documents.api.ts):
```typescript
uploadDocument: async (projectId: number, file: File): Promise<Document> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('projectId', projectId.toString());

  const response = await apiClient.post<Document>('/documents/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data', // Required for binary file uploads
    },
  });
  return response.data;
},
```

### 2. Rendering Rich Markdown AI Responses:
In [`src/components/chat/MessageContent.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/components/chat/MessageContent.tsx), messages from the AI are parsed and rendered with:
- Code syntax highlighting (JavaScript, Python, JSON, SQL)
- Tables and blockquotes
- Copy-to-clipboard buttons for code snippets

---

## 👥 Feature 4: Group & Project Collaboration with Invite Codes

Teams collaborate in Klaro via **Organizations / Groups**:

1. **Owner creates a Group**: Generates a unique 6-character alphanumeric invite code (e.g. `KL-89X2`).
2. **Member joins**: Enters `/groups/join` -> inputs the invite code -> Backend adds user to the group with `ROLE_MEMBER`.
3. **Role-Based Access Control (RBAC)**:
   - `ADMIN` / `OWNER`: Can delete projects, invite members, manage billing.
   - `MEMBER`: Can create and assign issues, upload documents, and participate in project chats.

---

## 🎓 Phase 6 Interview Checkpoint

### Q1: How do you implement a Drag-and-Drop Kanban board in React?
> **Answer**: We use `@dnd-kit/core` with column droppable containers and sortable item cards. The state is modeled as an object where keys are status names (`TO_DO`, `IN_PROGRESS`, `DONE`) and values are arrays of issues. On `dragEnd`, we execute an optimistic state update so the card moves instantly in the UI, then send a PATCH request to the backend. If the request fails, we revert to the previous state snapshot and display a toast alert.

### Q2: How do you handle file uploads in React with TypeScript?
> **Answer**: We use an `<input type="file" />` element, access `event.target.files[0]`, wrap it in a standard JavaScript `FormData` object (`formData.append('file', file)`), and send it via Axios with `'Content-Type': 'multipart/form-data'` headers.

---

👉 Next Step: Proceed to **[Phase 7: Interview Cracker & Senior Mental Models](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/learning-guide/PHASE_07_INTERVIEW_CRACKER_AND_SENIOR_MENTAL_MODELS.md)**!
