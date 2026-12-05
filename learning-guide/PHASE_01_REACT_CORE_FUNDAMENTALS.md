# Phase 1: React Core Fundamentals (From Zero to Mastery)

Welcome to Phase 1! In this module, you will understand the fundamental core of React from the ground up, with real code examples taken straight from the **Klaro** codebase.

---

## 1. What is React? The Core Mental Model

In traditional web development (Vanilla JavaScript / jQuery), you manually manipulated the DOM (Document Object Model):
```javascript
// Old Way: Imperative DOM Manipulation
const countElement = document.getElementById("count");
let count = 0;
count++;
countElement.innerText = count; // You tell the browser step-by-step what to do
```

**React uses a Declarative Mental Model:**
> **Formula:** `UI = f(State)`  
> Your User Interface (UI) is a direct function of your application's current State. You define what the UI should look like for any given state, and React automatically updates the browser DOM whenever the state changes.

---

## 2. What is JSX?

**JSX** stands for **JavaScript XML**. It looks like HTML inside JavaScript, but it is actually syntactic sugar for `React.createElement()` function calls.

### Why JSX?
Browsers do not understand JSX directly. When you build the project (via Next.js/Babel/SWC), JSX is compiled into JavaScript objects:

```tsx
// What you write (JSX):
const element = <button className="btn-primary">Click Me</button>;

// What the compiler transforms it to (JavaScript):
const element = React.createElement(
  'button',
  { className: 'btn-primary' },
  'Click Me'
);
```

### Key JSX Rules:
1. **Must return a single root element** (or use a Fragment `<>...</>` to group elements without adding extra HTML nodes).
2. **Use `className` instead of `class`** (because `class` is a reserved keyword in JavaScript).
3. **Embed JavaScript expressions using curly braces `{}`**:
   ```tsx
   const userName = "Arsh";
   return <h1>Welcome, {userName}!</h1>;
   ```
4. **Self-close tags** if they have no children: `<input />`, `<img />`.

---

## 3. Anatomy of a React Functional Component

A React component is simply a JavaScript function that returns JSX.

Let's look at a real component from Klaro: [src/components/ui/button.tsx](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/components/ui/button.tsx).

```tsx
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// 1. Definition of Props Interface (Contract of inputs)
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

// 2. The Functional Component
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
```

### Component Breakdown:
1. **Inputs (Props)**: The function parameters passed into the component.
2. **Logic / Hooks**: Any calculations, state, or effects before the `return`.
3. **Output (JSX)**: The virtual DOM tree describing what to display on screen.

---

## 4. Props vs State

| Feature | Props (Properties) | State |
| :--- | :--- | :--- |
| **Origin** | Passed down from a parent component | Declared and owned inside the component |
| **Mutability** | **Read-only (Immutable)**. A component must never modify its own props! | **Mutable via setter function** (`setState`) |
| **Purpose** | To configure or share data with a child component | To hold dynamic data that changes over time (e.g., input values, open/close modals, loaded data) |

### Real Example: Passing Props in Klaro
In [`src/app/(dashboard)/projects/[id]/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/projects/%5Bid%5D/page.tsx), the parent passes `isOpen`, `onClose`, and `onSuccess` as props to `UploadDocumentDialog`:

```tsx
<UploadDocumentDialog
  isOpen={isUploadDialogOpen}              // Boolean state passed as prop
  onClose={() => setIsUploadDialogOpen(false)} // Callback function passed as prop
  onSuccess={fetchProjectDocuments}        // Callback function passed as prop
  projectId={projectId}                   // Number ID passed as prop
/>
```

---

## 5. State Management with `useState`

`useState` is a React Hook that lets functional components remember values between renders.

### Syntax:
```tsx
const [stateValue, setStateValue] = useState<InitialType>(initialValue);
```

### Real Example from Klaro:
In [`src/app/(dashboard)/dashboard-client-layout.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/dashboard-client-layout.tsx#L27-L28):

```tsx
// 1. sidebarOpen holds whether mobile sidebar is visible (true/false)
const [sidebarOpen, setSidebarOpen] = useState(false);

// 2. isChecking holds whether we are still validating user login session
const [isChecking, setIsChecking] = useState(true);

// 3. Toggling sidebar state on click:
<button onClick={() => setSidebarOpen(!sidebarOpen)}>
  {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
</button>
```

### ⚠️ Golden Rules of State:
1. **Never mutate state directly!**
   - ❌ `sidebarOpen = true;` (React will NOT detect this, and no re-render will occur)
   - ✅ `setSidebarOpen(true);` (Notifies React to trigger a re-render)
2. **State updates are scheduled / asynchronous**: Calling `setCount(count + 1)` doesn't update the variable on the exact next line of code; it queues a re-render with the new value.
3. **Functional updates for dependent state**:
   - If new state depends on old state, pass an updater function: `setSidebarOpen(prev => !prev);`

---

## 6. How Re-rendering and the Virtual DOM Work

### The 3-Step Lifecycle of a React Render:
1. **Trigger**: State changes (via `setState`) or parent re-renders.
2. **Render (Diffing Phase)**: React calls your component function, generates a new Virtual DOM tree (lightweight in-memory JS representation), and compares ("diffs") it with the previous tree.
3. **Commit Phase**: React applies only the minimal required changes to the real browser DOM.

```
[ User clicks button ] 
      ⬇️
[ setState called ] 
      ⬇️
[ React generates New Virtual DOM ] 
      ⬇️
[ Diffing Algorithm: Finds differences ] 
      ⬇️
[ Updates ONLY changed DOM elements ] 
      ⬇️
[ Browser repaints UI ]
```

---

## 7. Side Effects and `useEffect`

A **Side Effect** is any operation that interacts with the outside world beyond rendering UI (e.g., API calls, timers, subscribing to WebSockets, accessing `localStorage`).

### Syntax & The Dependency Array:
```tsx
useEffect(() => {
  // 1. Code to run on effect trigger

  return () => {
    // 2. Optional Cleanup function (runs when component unmounts or before re-running effect)
  };
}, [dependency1, dependency2]); // 3. Dependency Array
```

### The 3 Variations of Dependency Arrays:
1. **`useEffect(() => { ... })`** (No array): Runs on **every single render** (rarely desired).
2. **`useEffect(() => { ... }, [])`** (Empty array): Runs **only once** when the component mounts (initial load).
3. **`useEffect(() => { ... }, [projectId])`**: Runs on mount **AND** whenever `projectId` changes.

### Real Example from Klaro:
In [`src/app/(dashboard)/projects/[id]/page.tsx`](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/src/app/%28dashboard%29/projects/%5Bid%5D/page.tsx#L42-L46):

```tsx
useEffect(() => {
  // Whenever the project ID in the URL changes, refetch all data:
  fetchProjectDetails();
  fetchProjectIssues();
  fetchProjectDocuments();
}, [projectId]); // Dependency: Re-run when projectId changes
```

---

## 8. Lists, Keys, and Conditional Rendering

### Conditional Rendering
In React, we use JavaScript operators like ternary (`? :`) and logical AND (`&&`) to render elements conditionally:

```tsx
{/* 1. Ternary Operator */}
{isLoading ? <Spinner /> : <DashboardContent />}

{/* 2. Short-circuit Logical AND */}
{errorMessage && <div className="error-alert">{errorMessage}</div>}
```

### Rendering Lists with `.map()` and the `key` Prop
Whenever you render an array of items, React requires a unique `key` prop on each root element to track item identity during DOM diffing:

```tsx
<div className="space-y-2">
  {issues.map((issue) => (
    <IssueCard key={issue.id} issue={issue} />
  ))}
</div>
```

> **Why is `key` important for interviews?**  
> Without unique keys (or if you use array index `(item, index) => ...`), when items are added, deleted, or reordered, React can't distinguish which specific item moved and may re-render the entire list or cause state synchronization bugs in child components.

---

## 🎓 Phase 1 Interview Checkpoint

### Q1: What happens when you call `setState` in React?
> **Answer**: `setState` enqueues a state update. React marks the component as dirty, schedules a re-render, compares the newly returned Virtual DOM with the previous Virtual DOM using its Reconciliation algorithm (Fiber engine), and updates only the modified elements in the real DOM during the commit phase.

### Q2: Why should you never mutate state directly?
> **Answer**: React relies on object identity and reference equality checks (`Object.is`) to know when to re-render. Direct mutation (`state.user.name = 'John'`) does not change the object reference, causing React to miss the update and skip re-rendering.

### Q3: What is the Virtual DOM and why does React use it?
> **Answer**: The Virtual DOM is a lightweight JavaScript representation of the real browser DOM. Real DOM operations are slow because they trigger browser style recalculations, layout reflows, and repaints. React creates virtual trees in memory, computes minimal diffs, and batches real DOM updates together for optimal performance.

---

👉 Next Step: Proceed to **[Phase 2: TypeScript Interfaces & Data Flow](file:///Users/arshwadhwa/Workspace/projects/Klaro-Front/learning-guide/PHASE_02_TYPESCRIPT_INTERFACES_DATA_FLOW.md)**!
