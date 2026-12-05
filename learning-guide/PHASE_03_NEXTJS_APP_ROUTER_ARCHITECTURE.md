# Phase 3: Next.js 15 App Router Architecture

Welcome to Phase 3! In this module, you will learn why **Next.js** has become the industry standard framework for modern React applications and how its **App Router** powers the architecture of Klaro.

---

## 1. Why Next.js Over Plain React (Vite / CRA)?

In traditional Single Page Applications (SPAs created with Create React App or Vite):
- The browser downloads an empty `<div id="root"></div>` along with a massive JavaScript bundle.
- The user sees a blank screen until all JavaScript downloads, parses, and executes (slow First Contentful Paint - FCP).
- Search engine web crawlers (SEO) often struggle to index dynamic content.

**Next.js introduces Hybrid Rendering:**
1. **Server-Side Rendering (SSR)**: Generates HTML on the server on every request for up-to-date data.
2. **Static Site Generation (SSG)**: Pre-renders static pages into HTML at build time for lightning-fast edge delivery.
3. **React Server Components (RSC)**: Renders non-interactive components entirely on the server, sending zero JavaScript to the client.
4. **Automatic Code Splitting & Optimization**: Images (`next/image`), Fonts (`next/font`), and Script optimization out of the box.

---

## 2. File-Based Routing System in Next.js 15

Next.js uses a **folder-based routing system** inside the `src/app/` directory:

| Special File | Role & Purpose |
| :--- | :--- |
| **`page.tsx`** | Makes a route publicly accessible. The exported default function is the page UI. |
| **`layout.tsx`** | Shared UI wrapper for a subtree of routes. **Does not re-render** on page navigation, preserving state. |
| **`loading.tsx`** | Wrapped in React `<Suspense>` to automatically display a loading skeleton while the page loads. |
| **`error.tsx`** | React Error Boundary that catches runtime errors within the subtree without crashing the entire app. |
| **`not-found.tsx`** | Custom 404 page for unmatched routes. |

---

## 3. Route Groups: The Secret Behind `(auth)` & `(dashboard)`

In Klaro's `src/app/` directory, you will notice folders enclosed in parentheses:
```
src/app/
├── (auth)/
│   ├── login/page.tsx       --> URL: /login
│   └── signup/page.tsx      --> URL: /signup
├── (dashboard)/
│   ├── dashboard/page.tsx   --> URL: /dashboard
│   ├── projects/page.tsx    --> URL: /projects
│   ├── projects/[id]/       --> URL: /projects/:id
│   └── layout.tsx           --> Wraps ALL dashboard pages with sidebar + header
├── layout.tsx               --> Root layout (HTML + Fonts + Toaster)
└── page.tsx                 --> URL: / (Landing Page)
```

### Why use Parentheses `(...)`?
Folders wrapped in parentheses are **Route Groups**. They are **omitted from the URL path**:
- `src/app/(auth)/login/page.tsx` becomes `http://localhost:3000/login` (NOT `/auth/login`).
- `src/app/(dashboard)/projects/page.tsx` becomes `http://localhost:3000/projects`.

### Major Architectural Benefit:
Route Groups allow you to assign **completely different layouts** to different sections of your website without changing URL paths!
- The `(auth)` group has a clean centered card layout without a sidebar.
- The `(dashboard)` group has a persistent sidebar, top navigation header, and auth session protection.

---

## 4. Server Components (`RSC`) vs Client Components (`'use client'`)

By default, every component inside the Next.js `app/` directory is a **React Server Component (RSC)**.

```
                  ┌─────────────────────────────────────┐
                  │    React Server Component (RSC)     │
                  │   - Runs ONLY on server             │
                  │   - Zero JS sent to browser         │
                  │   - Cannot use hooks or DOM events  │
                  └──────────────────┬──────────────────┘
                                     │ imports
                  ┌──────────────────▼──────────────────┐
                  │   Client Component ('use client')   │
                  │   - Runs on server AND browser      │
                  │   - Can use useState, useEffect     │
                  │   - Handles clicks, forms, DnD      │
                  └─────────────────────────────────────┘
```

### Comparison Matrix:

| Feature | Server Component (Default) | Client Component (`'use client'`) |
| :--- | :--- | :--- |
| **Directive** | None | Must put `'use client';` at line 1 |
| **Where it executes** | Only on the server | Server pre-render + Client browser |
| **`useState`, `useEffect`** | ❌ No | ✅ Yes |
| **Browser APIs (`localStorage`, `window`)** | ❌ No | ✅ Yes |
| **Event Handlers (`onClick`, `onChange`)** | ❌ No | ✅ Yes |
| **Direct DB / File Access** | ✅ Yes | ❌ No (Security risk) |

### Real Example in Klaro:
- [`src/app/layout.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/layout.tsx) is a **Server Component**: it exports metadata for SEO and injects Google Fonts.
- [`src/app/(dashboard)/dashboard-client-layout.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/dashboard-client-layout.tsx#L1) starts with `'use client';` because it checks `localStorage`, uses `useState`, and listens to logout clicks.

---

## 5. Dynamic Routing with `[id]`

When you need dynamic parameter URLs (e.g. `/projects/1`, `/projects/2`, `/documents/45/chat`), create a folder with square brackets: `[id]`.

### Reading URL Parameters in Klaro:
In [`src/app/(dashboard)/projects/[id]/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/projects/%5Bid%5D/page.tsx#L26-L28):

```tsx
'use client';
import { useParams, useRouter } from 'next/navigation';

export default function ProjectDetailPage() {
  const params = useParams(); // Reads dynamic route params
  const router = useRouter(); // Next.js programmatic navigation
  
  const projectId = Number(params.id); // If URL is /projects/42, params.id is "42"
  
  // Now you can fetch data for project #42!
}
```

---

## 6. Client Navigation: `<Link>` vs `useRouter`

In Next.js, never use regular HTML `<a href="...">` tags for internal pages because they cause a full browser refresh.

### 1. Declarative Navigation: `next/link`
```tsx
import Link from 'next/link';

<Link 
  href={`/projects/${project.id}`} 
  className="text-blue-500 hover:underline"
>
  View Project
</Link>
```
- **Automatic Prefetching**: When a `<Link>` appears in the user's viewport, Next.js prefetches the page bundle in the background, making clicks feel instantaneous.

### 2. Programmatic Navigation: `useRouter()`
Used when you need to redirect after an action (e.g., after login or form submission):
```tsx
import { useRouter } from 'next/navigation';

const router = useRouter();

const handleLogout = async () => {
  await logout();
  router.push('/login'); // Redirects user to login page
};
```

---

## 7. Understanding Hydration & SSR-Safe Storage

### What is Hydration?
1. The Next.js server pre-renders the React component into static HTML.
2. The browser renders this HTML immediately (the user sees the layout).
3. The JavaScript bundle loads and **hydrates** the static HTML, attaching event listeners (`onClick`) and initializing React state.

### The "Hydration Mismatch" Bug:
If the server renders one thing (e.g., `user is logged out` because the server has no access to browser `localStorage`), but the client immediately renders `user is logged in`, React throws a **Hydration Error**.

### Klaro's Architectural Fix:
Look at [`src/lib/stores/authStore.ts`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/lib/stores/authStore.ts#L9-L23):
```typescript
// SSR-safe localStorage wrapper — no-ops on the server
const ssrSafeStorage = {
  getItem: (key: string) => {
    if (typeof window === 'undefined') return null; // Safe on server
    return localStorage.getItem(key);
  },
  setItem: (key: string, value: string) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(key, value);
  },
  removeItem: (key: string) => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(key);
  },
};
```
This ensures the server never crashes when evaluating code that touches browser-only storage!

---

## 🎓 Phase 3 Interview Checkpoint

### Q1: What is the difference between Next.js App Router and Pages Router?
> **Answer**: The App Router (introduced in Next.js 13) uses the `app/` directory and is built on React Server Components (RSC) by default, supporting nested layouts, streaming via React Suspense, and route groups `(...)`. The older Pages Router in `pages/` relied on client-side rendering with `getServerSideProps` or `getStaticProps` on a per-page level.

### Q2: When should you use `'use client'` in Next.js?
> **Answer**: You only add `'use client'` when a component requires client-side interactivity: React hooks (`useState`, `useEffect`), browser APIs (`window`, `localStorage`, WebSockets), or event listeners (`onClick`, `onSubmit`). Leaf components that require interactivity should be marked client, while data fetching and layout wrappers remain server components whenever possible.

### Q3: What are Route Groups in Next.js?
> **Answer**: Route Groups are directories enclosed in parentheses (e.g., `(auth)`, `(dashboard)`). They allow developers to organize routes and apply distinct layout hierarchies without affecting the public URL structure.

---

👉 Next Step: Proceed to **[Phase 4: State Management & Custom Hooks](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/learning-guide/PHASE_04_STATE_MANAGEMENT_AND_CUSTOM_HOOKS.md)**!
