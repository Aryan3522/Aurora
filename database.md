# AURORA DATABASE SPECIFICATION

This document is the single source of truth for all database operations.

All queries, services, APIs, and AI actions must follow this schema.

Never invent new tables.

Never invent new columns.

Never invent relationships.

If data is missing from this document, ask for clarification before generating code.

---

# DATABASE

Provider:

Supabase

Database:

PostgreSQL

---

# USERS

Table:

profiles

Purpose:

Stores user profile information.

Columns:

id UUID PRIMARY KEY

auth_user_id UUID UNIQUE NOT NULL

name TEXT NOT NULL

age INTEGER

gender TEXT

height_cm INTEGER

weight_kg INTEGER

activity_level TEXT

wake_up_time TIME

bed_time TIME

created_at TIMESTAMP

updated_at TIMESTAMP

---

# USER GOALS

Table:

user_goals

Purpose:

Stores selected health goals.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

goal_type TEXT

created_at TIMESTAMP

Supported goal_type values:

* improve_hydration
* sleep_better
* build_habits
* eat_healthier
* improve_energy
* improve_consistency

---

# USER PREFERENCES

Table:

user_preferences

Purpose:

Stores notification preferences.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

hydration_reminders BOOLEAN

sleep_reminders BOOLEAN

habit_reminders BOOLEAN

daily_insights BOOLEAN

created_at TIMESTAMP

updated_at TIMESTAMP

---

# HYDRATION

Table:

hydration_logs

Purpose:

Stores water intake.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

amount_ml INTEGER NOT NULL

logged_at TIMESTAMP

created_at TIMESTAMP

---

# SLEEP

Table:

sleep_logs

Purpose:

Stores sleep information.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

sleep_start TIMESTAMP

sleep_end TIMESTAMP

duration_minutes INTEGER

created_at TIMESTAMP

---

# HABITS

Table:

habits

Purpose:

Stores user-created habits.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

title TEXT

description TEXT

frequency TEXT

is_active BOOLEAN

created_at TIMESTAMP

updated_at TIMESTAMP

Supported frequency values:

* daily
* weekly

---

# HABIT LOGS

Table:

habit_logs

Purpose:

Tracks habit completion.

Columns:

id UUID PRIMARY KEY

habit_id UUID REFERENCES habits(id)

user_id UUID REFERENCES profiles(id)

status TEXT

logged_at TIMESTAMP

created_at TIMESTAMP

Supported status values:

* completed
* skipped

---

# NUTRITION

Table:

nutrition_logs

Purpose:

Stores meal entries.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

meal_type TEXT

meal_name TEXT

calories INTEGER

protein INTEGER

carbohydrates INTEGER

fat INTEGER

logged_at TIMESTAMP

created_at TIMESTAMP

Supported meal_type values:

* breakfast
* lunch
* dinner
* snack

---

# DAILY INSIGHTS

Table:

daily_insights

Purpose:

Stores AI-generated daily insights.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

insight TEXT

created_at TIMESTAMP

---

# AI MEMORY

Table:

ai_memories

Purpose:

Stores personalized observations.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

memory_type TEXT

memory_text TEXT

created_at TIMESTAMP

Examples:

* hydration_pattern
* sleep_pattern
* habit_pattern

---

# STREAKS

Table:

streaks

Purpose:

Stores user streak information.

Columns:

id UUID PRIMARY KEY

user_id UUID REFERENCES profiles(id)

streak_type TEXT

current_streak INTEGER

longest_streak INTEGER

updated_at TIMESTAMP

Supported streak_type values:

* hydration
* sleep
* habit
* nutrition

---

# RELATIONSHIPS

profiles

1:N hydration_logs

1:N sleep_logs

1:N habits

1:N nutrition_logs

1:N ai_memories

1:N daily_insights

1:N streaks

habits

1:N habit_logs

---

# INDEXES

Create indexes on:

user_id

logged_at

created_at

habit_id

for performance.

---

# AI AGENT ACTIONS

The AI companion is allowed to perform:

Create hydration_logs

Create sleep_logs

Create habits

Create habit_logs

Create nutrition_logs

Read user goals

Read user preferences

Read user history

Generate daily insights

Generate AI memories

The AI companion is NOT allowed to create new tables or modify schema.

---

# SCHEMA CHANGE RULE

Before creating any new table:

1. Justify the need.
2. Explain impact.
3. Obtain approval.

Never modify schema automatically.
