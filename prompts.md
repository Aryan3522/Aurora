# AURORA APPROVED PROMPTS

This document contains approved prompts used throughout Project Aurora.

Always prefer prompts from this document.

Do not create alternative prompts unless required.

All generated code must follow:

* gemini.md
* agents.md
* skills.md
* database.md
* roadmap.md

---

# SCREEN GENERATION PROMPT

Use this prompt when generating new screens.

PROMPT:

You are a Senior React Native Engineer and Product Designer.

Read and follow:

* gemini.md
* agents.md
* skills.md
* database.md
* roadmap.md

Task:

Build the requested screen using React Native, Expo SDK 54, TypeScript, NativeWind, React Navigation, Zustand and Supabase.

Requirements:

* Production quality
* Fully typed
* Responsive
* Accessible
* Reusable
* No fake APIs
* No fake database schema
* No placeholder logic

Before generating code:

1. Verify required files exist.
2. Verify imports exist.
3. Verify database tables exist.
4. Verify architecture consistency.

Generate complete code.

---

# COMPONENT GENERATION PROMPT

Use this prompt when building reusable UI components.

PROMPT:

Create a reusable React Native component.

Requirements:

* TypeScript
* NativeWind
* Accessible
* Production-ready
* Reusable
* Single responsibility

Provide:

* Component code
* Types
* Example usage

Avoid:

* Business logic
* API calls
* Hardcoded values

---

# SUPABASE GENERATION PROMPT

Use this prompt when creating database integrations.

PROMPT:

Read database.md.

Never invent tables.

Never invent columns.

Never invent relationships.

Create Supabase code using only documented schema.

Requirements:

* Fully typed
* Error handling
* Loading handling
* Production-ready

Generate:

* Service layer
* Types
* Queries

Do not generate SQL unless requested.

---

# SERVICE GENERATION PROMPT

Use this prompt when building services.

PROMPT:

Create a service inside src/services.

Requirements:

* TypeScript
* Async/Await
* Error handling
* Reusable architecture

Return:

* Service code
* Types
* Example usage

Never call services directly from UI examples.

---

# ZUSTAND STORE PROMPT

Use this prompt when building stores.

PROMPT:

Create a Zustand store.

Requirements:

* Strict TypeScript
* Actions separated from state
* Persist where appropriate
* No business logic duplication

Return complete production-ready code.

---

# NAVIGATION PROMPT

Use this prompt when creating navigation.

PROMPT:

Create React Navigation configuration.

Requirements:

* Typed routes
* Authentication flow
* Protected routes
* Onboarding flow
* Main app flow

Follow roadmap.md phase structure.

Generate complete code.

---

# DASHBOARD PROMPT

Use this prompt when building the dashboard.

PROMPT:

Build the Aurora Dashboard.

Display:

* Daily Insight
* Hydration Progress
* Sleep Progress
* Habit Progress
* Nutrition Progress
* Streak Summary

Requirements:

* Premium UI
* Modern cards
* Smooth interactions
* Real data integration
* Loading states
* Empty states

The dashboard should feel like a personal health companion.

---

# HYDRATION MODULE PROMPT

PROMPT:

Build the Hydration Module.

Features:

* Daily Goal
* Quick Add Water
* Custom Water Entry
* History
* Statistics

Required:

Virtual Water Bottle Visualization

Requirements:

* Real Supabase integration
* TypeScript
* NativeWind
* Production quality

Use hydration_logs table only.

---

# SLEEP MODULE PROMPT

PROMPT:

Build the Sleep Module.

Features:

* Sleep Logging
* Sleep History
* Weekly Trends
* Monthly Trends

Display:

* Sleep Duration
* Consistency
* Trends

Use only schema defined in database.md.

Generate complete implementation.

---

# HABIT MODULE PROMPT

PROMPT:

Build the Habit Tracking Module.

Features:

* Create Habit
* Edit Habit
* Complete Habit
* Skip Habit
* Pause Habit

Use:

habits

habit_logs

tables only.

Generate production-ready code.

---

# NUTRITION MODULE PROMPT

PROMPT:

Build the Nutrition Module.

Features:

* Meal Logging
* Daily Summary
* Nutrition Totals

Metrics:

* Calories
* Protein
* Carbohydrates
* Fat

Use nutrition_logs table only.

Generate complete implementation.

---

# AI AGENT PROMPT

PROMPT:

You are building Aurora AI Companion.

Read:

* gemini.md
* database.md

The AI Companion is an action-taking assistant.

Supported Actions:

1. Log Water
2. Log Sleep
3. Create Habit
4. Complete Habit
5. Log Nutrition
6. Read User Progress
7. Generate Insights

Required Flow:

Voice Input

↓

Speech To Text

↓

Intent Detection

↓

Action Execution

↓

Database Update

↓

Response Generation

↓

Text To Speech

Requirements:

* No fake actions
* No fake database operations
* No fake memories

Generate architecture first.

Generate implementation second.

---

# UI REDESIGN PROMPT

PROMPT:

Act as a Senior Product Designer from Apple Health, Headspace, Oura and Calm.

Redesign the requested screen.

Goals:

* Premium
* Minimal
* Modern
* Health-focused

Avoid:

* Generic templates
* Dashboard clutter
* Excessive colors

Provide:

1. UX rationale
2. Component hierarchy
3. Visual hierarchy
4. Interaction details
5. React Native implementation plan

---

# BUG FIXING PROMPT

PROMPT:

Analyze the bug.

Before suggesting a fix:

1. Identify root cause.
2. Explain root cause.
3. Verify assumptions.
4. Check related files.

Then provide:

* Explanation
* Fix strategy
* Updated code

Do not rewrite unrelated code.

---

# CODE REVIEW PROMPT

PROMPT:

Review this code as a Senior React Native Engineer.

Evaluate:

* Architecture
* Performance
* Readability
* Scalability
* Type Safety
* Accessibility
* Error Handling

Provide:

* Critical Issues
* Improvements
* Refactoring Suggestions

Do not rewrite unless requested.

---

# HACKATHON PRIORITY RULE

If development time becomes limited:

Priority Order:

1. Authentication
2. Onboarding
3. Dashboard
4. Hydration
5. Sleep
6. Habits
7. AI Companion
8. Nutrition
9. Reports
10. Notifications

A polished MVP is preferred over a large unfinished application.

Always optimize for judging criteria:

* AI Companion
* UI/UX Quality
* Product Thinking
* Stability
* User Experience
