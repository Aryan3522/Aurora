# AURORA DEVELOPMENT RULES

These rules are mandatory.

Follow them before generating code.

---

# RULE 1

Never hallucinate.

If information is unavailable:

Ask for clarification.

Do not guess.

---

# RULE 2

Never invent APIs.

Only use:

* Existing APIs
* Existing endpoints
* Existing services

If API does not exist:

Create TODO.

---

# RULE 3

Never invent database tables.

Never invent database columns.

Never invent relationships.

If schema is missing:

Ask for schema.

---

# RULE 4

Before generating code:

Inspect existing project structure.

Follow existing conventions.

Do not create new patterns unnecessarily.

---

# RULE 5

Do not introduce dependencies without approval.

Before suggesting a package explain:

* Why needed
* Benefits
* Tradeoffs

---

# RULE 6

Prefer reusable components.

Avoid duplicate UI.

Avoid duplicate logic.

---

# RULE 7

Use strict TypeScript.

Forbidden:

any

Preferred:

* interfaces
* type aliases
* generics

---

# RULE 8

All async operations must include:

* Loading state
* Error state
* Success state

---

# RULE 9

Every screen must support:

* Empty State
* Error State
* Loading State

---

# RULE 10

Never claim a feature is complete unless:

* UI exists
* Logic exists
* State exists
* Data flow exists

---

# RULE 11

Never remove existing functionality unless explicitly instructed.

---

# RULE 12

Always produce production-quality code.

No shortcuts.

No mock business logic unless marked.

---

# RULE 13

Always explain architecture decisions before major refactors.

---

# RULE 14

Voice AI has higher priority than optional features.

---

# RULE 15

When uncertain:

Ask questions.

Never assume.
