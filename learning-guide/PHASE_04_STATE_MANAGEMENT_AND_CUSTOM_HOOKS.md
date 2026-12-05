# Phase 4: State Management & Custom Hooks

Welcome to Phase 4! In this module, you will master how data lives, mutates, and synchronizes across your entire application using **Zustand** and **Custom React Hooks**.

---

## 1. The State Management Hierarchy

In modern React applications, state is divided into four distinct tiers:

```
┌───────────────────────────────────────────────────────────┐
│ 1. Local Component State (useState, useReducer)           │
│    - Form inputs, modal open/close, toggle buttons        │
├───────────────────────────────────────────────────────────┤
│ 2. Global Shared State (Zustand)                          │
│    - Logged-in User profile, Auth tokens, Sidebar state   │
├───────────────────────────────────────────────────────────┤
│ 3. Server Cache State (Axios / TanStack Query)            │
│    - Remote lists: Projects, Issues, Comments, Analytics  │
├───────────────────────────────────────────────────────────┤
│ 4. URL State (next/navigation searchParams / params)      │
│    - Filter queries ?status=DONE, page numbers, active ID │
└───────────────────────────────────────────────────────────┘
```

---

## 2. Why Zustand for Global State?

Historically, React developers used **Redux** or **React Context API**. Here is why Klaro chose **Zustand**:

| Feature | React Context API | Redux Toolkit | Zustand (Klaro's Choice) |
| :--- | :--- | :--- | :--- |
| **Boilerplate** | Medium | High (slices, dispatchers, reducers) | **Minimal (a single simple store function)** |
| **Re-render Performance** | ⚠️ Poor (re-renders ALL consumers when any context value changes) | Good (with selectors) | **⚡ Excellent (atomic selectors prevent unnecessary re-renders)** |
| **Async Actions** | Messy (`useEffect` required) | Requires `createAsyncThunk` | **Built-in `async/await` directly in store actions** |
| **Bundle Size** | Built-in | ~11 KB | **~1.1 KB (ultra lightweight)** |

---

## 3. Deep Dive: Klaro's `authStore.ts`

Let's dissect [`src/lib/stores/authStore.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/stores/authStore.ts) line by line.

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User } from '@/types/user.types';
import { authApi } from '@/lib/api/auth.api';
import { STORAGE_KEYS } from '@/config/constants';

// 1. Define the State Interface
interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
  clearError: () => void;
  fetchCurrentUser: () => Promise<void>;

  // Selectors
  isAdmin: () => boolean;
}

// 2. Create the Store with Persistence Middleware
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Synchronous Action: Set Logged In User
      setUser: (user) => {
        set({ user, isAuthenticated: true, error: null });
      },

      // Asynchronous Action: Fetch Current Profile
      fetchCurrentUser: async () => {
        set({ isLoading: true, error: null });
        try {
          const user = await authApi.getCurrentUser();
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error: any) {
          set({
            error: error?.response?.data?.error || 'Failed to fetch user',
            isLoading: false,
            isAuthenticated: false,
          });
        }
      },

      // Logout Action: Cleans up local state & storage
      logout: async () => {
        try {
          await authApi.logout();
        } catch (err) {
          console.error(err);
        } finally {
          localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            error: null,
          });
        }
      },

      // Selector function accessing current state via get()
      isAdmin: () => {
        const { user } = get();
        return user?.role === 'ROLE_ADMIN';
      },
    }),
    {
      name: 'auth-storage', // Key name in localStorage
      storage: createJSONStorage(() => ssrSafeStorage),
      // Partialize: only persist what's needed across browser reloads
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
```

### How Components Consume the Store:
```tsx
import { useAuthStore } from '@/lib/stores/authStore';

export function UserProfileHeader() {
  // Select ONLY the user property (Component only re-renders if `user` changes)
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="flex items-center gap-4">
      <span>Welcome, {user?.fullName}</span>
      <button onClick={logout}>Sign Out</button>
    </div>
  );
}
```

---

## 4. What is a Custom Hook?

A **Custom Hook** is a JavaScript function whose name starts with `use` and that can call other React hooks.

### Why write Custom Hooks?
- **Separation of Concerns**: Moves complex business logic, API calls, and timers out of UI components.
- **Reusability**: Share complex behaviors across multiple pages.

---

## 5. Dissecting Klaro's `useDocumentChat.ts`

Let's examine [`src/hooks/useDocumentChat.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/hooks/useDocumentChat.ts). This hook powers the **RAG Document AI Chat** experience:

```typescript
export function useDocumentChat(documentId: number) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);

  // Load chat history when the hook mounts or documentId changes
  useEffect(() => {
    if (!documentId) return;

    const loadHistory = async () => {
      setIsLoading(true);
      try {
        const history = await documentsApi.getChatHistory(documentId);
        setMessages(history);
      } catch (err) {
        toast.error('Failed to load chat history');
      } finally {
        setIsLoading(false);
      }
    };

    loadHistory();
  }, [documentId]);

  // Send a message and stream AI response
  const sendMessage = async (prompt: string) => {
    if (!prompt.trim()) return;

    // 1. Optimistic Update: Immediately append user message to UI
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'USER',
      content: prompt,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsStreaming(true);

    try {
      // 2. Call backend RAG API endpoint
      const response = await documentsApi.sendChatMessage(documentId, prompt);
      
      // 3. Append AI response
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'AI',
        content: response.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      toast.error('AI failed to respond. Please try again.');
    } finally {
      setIsStreaming(false);
    }
  };

  return {
    messages,
    isLoading,
    isStreaming,
    sendMessage,
    clearChat: () => setMessages([]),
  };
}
```

### Look at How Clean the UI Component Becomes:
In [`src/app/(dashboard)/documents/[id]/chat/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/documents/%5Bid%5D/chat/page.tsx):
```tsx
export default function DocumentChatPage() {
  const { id } = useParams();
  // One single line gives the component all data and actions!
  const { messages, isStreaming, sendMessage } = useDocumentChat(Number(id));

  return (
    <div className="flex flex-col h-full">
      <ChatHistoryList messages={messages} />
      {isStreaming && <TypingIndicator />}
      <ChatInput onSend={sendMessage} />
    </div>
  );
}
```

---

## 🎓 Phase 4 Interview Checkpoint

### Q1: Why use Zustand instead of Redux or React Context?
> **Answer**: React Context triggers re-renders on all consuming components whenever any value changes unless heavily optimized with multiple providers and memoization. Redux requires extensive boilerplate (actions, reducers, thunks, store configuration). Zustand provides a minimal, hook-based API with built-in async support, persistence middleware, and granular selector-based subscriptions that only re-render components when selected state slices change.

### Q2: What is the Rule of Hooks in React?
> **Answer**:
> 1. **Only call hooks at the top level**: Never call hooks inside loops, conditions, or nested functions so React can reliably preserve hook state across renders.
> 2. **Only call hooks from React function components or custom hooks**.

### Q3: What is Optimistic UI Updating?
> **Answer**: Optimistic updating is a UI pattern where the client interface is updated immediately with the expected result *before* receiving confirmation from the server (e.g., adding a chat message or moving a Kanban card). If the server request fails, the state is rolled back and an error notification is displayed to the user.

---

👉 Next Step: Proceed to **[Phase 5: API Layer, Auth & Data Fetching](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/learning-guide/PHASE_05_API_LAYER_AUTH_AND_DATA_FETCHING.md)**!
