# AURORA ENGINEERING STANDARDS

---

# REACT NATIVE

Always use:

* Functional Components
* React Hooks
* TypeScript

Never use:

* Class Components

---

# PROJECT STRUCTURE

src/

app/

components/

features/

hydration/
sleep/
habits/
nutrition/
ai/

hooks/

services/

store/

types/

utils/

constants/

assets/

---

# COMPONENT DESIGN

Components should:

* Have one responsibility
* Be reusable
* Be typed
* Be testable

Keep UI separate from business logic.

---

# STATE MANAGEMENT

Use Zustand.

Global State:

* Auth
* User
* Health Data
* AI State

Local State:

* Forms
* Modals
* Temporary UI State

---

# DATA FETCHING

All network requests must go through:

src/services

Never call APIs directly from screens.

---

# SUPABASE

Create separate services:

auth.service.ts

hydration.service.ts

sleep.service.ts

habit.service.ts

nutrition.service.ts

ai.service.ts

---

# FORM VALIDATION

Use:

* React Hook Form
* Zod

Every form must have validation.

---

# ERROR HANDLING

Use:

try/catch

Handle:

* Network Errors
* Validation Errors
* Unknown Errors

---

# PERFORMANCE

Use:

* React.memo
* useMemo
* useCallback

only when justified.

Avoid premature optimization.

---

# FILE SIZE LIMITS

Screen:

Maximum 300 lines

Component:

Maximum 200 lines

Hook:

Maximum 150 lines

Service:

Maximum 250 lines

Split files when needed.

---

# ACCESSIBILITY

Support:

* Screen Readers
* Large Touch Targets
* Readable Text

---

# CODE GENERATION CHECKLIST

Before generating code verify:

✓ imports exist

✓ files exist

✓ paths exist

✓ types exist

✓ services exist

✓ no fake APIs

✓ no fake schemas

✓ no fake data

✓ follows architecture

Generate code only after verification.

---

# QUALITY BAR

Every code change should be:

* Maintainable
* Scalable
* Readable
* Consistent
* Production Ready
