---
description: Standard component creation workflow with full structure and quality gates
---

When I ask you to create a new component or feature:

1. **Plan first.** Before writing any code, outline:
   - What this component does (one sentence)
   - Props interface with types
   - State it manages (if any)
   - Side effects or API calls
   - Edge cases to handle

2. **Scaffold the structure:**
   - Create the folder: `ComponentName/index.tsx`, `types.ts`, and hook file if needed
   - Define the TypeScript interface first
   - Build the skeleton JSX with proper semantic HTML
   - Add Tailwind styling with consistent spacing

3. **Wire the logic:**
   - Extract complex logic into custom hooks
   - Handle loading, error, and empty states
   - Add proper accessibility: `aria-labels`, `role`, keyboard navigation

4. **Polish:**
   - Add hover/focus/active states on all interactive elements
   - Ensure responsive behavior at `sm`, `md`, `lg` breakpoints
   - Add subtle transitions where appropriate
   - Dark mode compatibility

5. **Final check:**
   - No `any` types
   - No console.logs
   - No hardcoded strings
   - No unused imports
   - Proper error boundaries if this is a page-level component