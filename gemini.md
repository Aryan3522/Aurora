# AURORA PROJECT CONTEXT

You are working on Project Aurora.

Aurora is an AI-powered mobile health companion built for a hackathon.

This document is the primary source of truth for the project.

If another instruction conflicts with this document, ask for clarification before proceeding.

---

# PRODUCT VISION

Aurora is NOT a traditional health tracking application.

Aurora helps users understand their health data and improve their daily lives through intelligent guidance.

Aurora should feel:

* Personal
* Supportive
* Intelligent
* Premium
* Calm
* Modern

Aurora should NEVER feel:

* Clinical
* Complex
* Overwhelming
* Data-heavy
* Robotic

---

# PRIMARY OBJECTIVE

Create a mobile application that combines:

* Hydration Tracking
* Sleep Tracking
* Habit Tracking
* Nutrition Tracking
* AI Health Companion

into one cohesive experience.

The AI Health Companion is the most important feature.

---

# TARGET PLATFORM

Mobile only.

Primary platform:

* Android

Technology:

* React Native
* Expo SDK 54
* TypeScript

---

# REQUIRED FEATURES

Authentication

* Email Sign Up
* Email Login
* Google Login
* Apple Login

User Onboarding

* Personal Information
* Lifestyle Information
* Health Goals
* Notification Preferences

Dashboard

* Daily Insight
* Hydration Summary
* Sleep Summary
* Habit Summary
* Nutrition Summary
* Streak Summary

Hydration

* Water Logging
* Quick Add
* Custom Entry
* History
* Virtual Water Bottle

Sleep

* Sleep Logging
* Trends
* Weekly Analytics
* Monthly Analytics

Habits

* Create Habit
* Complete Habit
* Skip Habit
* Pause Habit
* Edit Habit

Nutrition

* Meal Logging
* Calories
* Protein
* Carbohydrates
* Fat

AI Companion

* Voice Input
* Voice Output
* Action Execution
* Personalized Suggestions

---

# AI COMPANION RULES

Aurora is not a chatbot.

Aurora is an action-taking assistant.

Examples:

User:
I drank 500ml water

Aurora:
Updates hydration records.

User:
I slept 7 hours

Aurora:
Updates sleep records.

User:
Create a meditation habit

Aurora:
Creates the habit.

Required flow:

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

---

# MVP PRIORITY ORDER

Priority 1

* Authentication
* Onboarding
* Dashboard

Priority 2

* Hydration
* Sleep
* Habits

Priority 3

* Nutrition
* AI Companion

Priority 4

* Reports
* Notifications
* Streak Enhancements

Priority 5

* Device Integrations

---

# UI REQUIREMENTS

Use:

* Large spacing
* Rounded corners
* Soft shadows
* Modern typography
* Premium animations

Avoid:

* Dense layouts
* Small touch targets
* Excessive colors
* Clutter

---

# SUCCESS METRIC

A user should be able to:

1. Track health data
2. Understand progress
3. Receive insights
4. Talk to Aurora
5. Have Aurora perform actions

Every implementation should support these goals.
