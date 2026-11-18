---
name: angular-component-placement
description: Choose where Angular components belong in this project. Keep page- and feature-specific components beside their owning feature; use src/app/components only for components shared across features or the app shell.
---

# Angular component placement

- Keep a component used by one page or feature inside that page or feature folder. For example, company profile sections belong under `src/app/pages/company/`.
- Put a component under `src/app/components/` only when it is genuinely shared by multiple features or is part of the app-wide layout. Shared generic UI belongs under `src/app/components/ui/`; global header and footer components belong under `src/app/components/layouts/`.
- Do not create a shared component preemptively for hypothetical reuse. Move it to the shared components folder when a second real consumer appears or when the user explicitly asks for a reusable component.
- When moving a component, update imports and remove its old folder if it is empty.
