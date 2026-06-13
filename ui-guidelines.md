# AURORA UI GUIDELINES

This document defines the visual design system for Project Aurora.

All screens, components, and interactions must follow these guidelines.

The goal is to create a premium AI health companion experience.

Aurora should feel similar to:

* Apple Health
* Oura
* Headspace
* Calm

Aurora should NOT feel like:

* A hospital dashboard
* A fitness app
* An admin panel
* A spreadsheet

---

# DESIGN PHILOSOPHY

Keywords:

* Calm
* Human
* Intelligent
* Premium
* Spacious
* Modern

The interface should reduce anxiety.

The interface should encourage healthy behavior.

The interface should feel welcoming.

---

# COLOR SYSTEM

Primary Background

Light Mode:

#F8FAFC

Dark Mode:

#09090B

---

# SURFACE COLORS

Card Background Light:

#FFFFFF

Card Background Dark:

#18181B

Secondary Surface Light:

#F1F5F9

Secondary Surface Dark:

#27272A

---

# PRIMARY BRAND COLOR

Aurora Blue

#3B82F6

Usage:

* Primary buttons
* Progress indicators
* Highlights

Never use excessively.

---

# SECONDARY COLORS

Hydration

#06B6D4

Sleep

#8B5CF6

Habits

#10B981

Nutrition

#F59E0B

AI Companion

#6366F1

---

# SUCCESS

#22C55E

---

# WARNING

#F59E0B

---

# ERROR

#EF4444

---

# TEXT COLORS

Primary Text Light

#0F172A

Primary Text Dark

#F8FAFC

Secondary Text Light

#64748B

Secondary Text Dark

#A1A1AA

Muted Text Light

#94A3B8

Muted Text Dark

#71717A

---

# TYPOGRAPHY

Font Family

Primary:

System Font

Future Option:

Inter

---

# TYPOGRAPHY SCALE

Display Large

40px

Weight:

700

Usage:

Landing Screens

---

Display Medium

32px

Weight:

700

Usage:

Major Headlines

---

Heading 1

28px

Weight:

700

---

Heading 2

24px

Weight:

600

---

Heading 3

20px

Weight:

600

---

Body Large

18px

Weight:

400

---

Body

16px

Weight:

400

---

Caption

14px

Weight:

400

---

Small

12px

Weight:

400

---

# SPACING SYSTEM

Use only:

4
8
12
16
20
24
32
40
48
64

Avoid random spacing values.

Maintain consistency.

---

# BORDER RADIUS SYSTEM

Small

12

Medium

16

Large

24

Extra Large

32

Pill

999

Most Aurora cards should use:

24

---

# CARD DESIGN

Cards are the primary building block.

Requirements:

* Rounded corners
* Soft shadows
* Spacious padding

Card Radius:

24

Padding:

20

Minimum Height:

120

---

# SHADOW SYSTEM

Light Mode

Shadow Opacity:

0.08

Shadow Radius:

16

Shadow Offset:

0 8

---

Dark Mode

Use subtle borders.

Avoid strong shadows.

---

# BUTTON DESIGN

Primary Button

Background:

Aurora Blue

Radius:

16

Height:

56

Text Weight:

600

---

Secondary Button

Soft background

Minimal styling

---

Avoid:

* Tiny buttons
* Sharp corners

---

# INPUT DESIGN

Height:

56

Radius:

16

Padding Horizontal:

16

Use:

* Soft borders
* Large touch targets

---

# ICONOGRAPHY

Use:

Lucide Icons

Style:

Outline

Stroke:

2

Sizes:

16
20
24
32

Avoid mixing icon libraries.

---

# ANIMATION PRINCIPLES

Animations should feel:

* Natural
* Slow
* Smooth

Never:

* Bouncy
* Aggressive
* Distracting

---

# RECOMMENDED ANIMATION DURATION

Fast

150ms

Medium

250ms

Slow

350ms

---

# SCREEN LAYOUT

Top Section

Greeting

↓

Primary Insight

↓

Health Cards

↓

Secondary Actions

↓

Bottom Navigation

---

# DASHBOARD RULES

Dashboard must answer:

1. How am I doing?
2. What needs attention?
3. What should I do next?

Users should understand this within 5 seconds.

---

# DAILY INSIGHT CARD

This is Aurora's hero component.

Always position near the top.

Examples:

"You slept 1 hour less than your average this week."

"You're close to your hydration goal."

"You've completed your habits 4 days in a row."

The insight card should feel intelligent.

---

# HYDRATION VISUALIZATION

Virtual Water Bottle is a signature feature.

Requirements:

* Smooth fill animation
* Real-time updates
* Clear progress display

Should be visually satisfying.

---

# AI COMPANION SCREEN

The AI Companion should feel different from the rest of the app.

Characteristics:

* More conversational
* More personal
* More spacious

Avoid chatbot-style interfaces.

Avoid cluttered message bubbles.

Prioritize voice interactions.

---

# EMPTY STATES

Every empty state should:

1. Explain what is missing.
2. Explain why it matters.
3. Provide a clear action.

Example:

"No hydration entries yet."

"Start tracking your water intake to receive personalized insights."

Button:

"Add Water"

---

# ACCESSIBILITY

Minimum touch target:

44x44

Preferred:

56x56

Support:

* Screen readers
* Dynamic text
* High contrast

---

# PREMIUM EXPERIENCE CHECKLIST

Before shipping any screen verify:

✓ Large spacing

✓ Clear hierarchy

✓ Premium card design

✓ Accessible typography

✓ Consistent colors

✓ Consistent radii

✓ Smooth animations

✓ No visual clutter

✓ Supports dark mode

✓ Feels like a health companion

If a screen feels like a dashboard, redesign it.

If a screen feels like a health companion, keep it.

