---
name: "Lautaro Gregoraschuk Schmidt — Technology & Digital Solutions"
description: "Dark minimalist editorial design system for a multidisciplinary technology and digital solutions portfolio combining process analysis, automation, AI integration, and software development."
---

## Overview

This design system powers the personal portfolio of **Lautaro Gregoraschuk Schmidt**, a Technology & Digital Solutions Developer and advanced Information Systems Engineering student at UTN. The visual language combines modern technology consulting, digital product design, systems thinking, and minimalist editorial web design.

The aesthetic is anchored in **Midnight Blue & Electric Cyan**: deep midnight blue grounds, slate-blue card surfaces, generous negative space, subtle blue-gray borders, and disciplined typographic hierarchy. It deliberately avoids stereotypical purple AI aesthetics, excessive neon effects, generic programming imagery, and overly futuristic interfaces.

## Colors

The palette is built on a Deep Midnight Blue canvas (`#101820`), a secondary midnight layer (`#17232D`), and elevated card surfaces (`#1B2835`), paired with crisp off-white typography (`#EAF1F4`) and cool muted gray secondary text (`#A8B5BF`).

- **Electric Cyan (`#35C6D9`):** Primary accent used strategically for key calls to action, active navigation states, and workflow node highlights.
- **Steel Blue (`#6497B1`):** Restraint-focused secondary accent used sparingly for systems integration and automation connections, replacing any purple hues.
- **Subtle Blue-Gray Borders (`#293949`):** Low-opacity-feel structural borders that define card and diagram boundaries without heavy shadows.

```yaml
colors:
  deep-midnight: "#101820"
  secondary-midnight: "#17232D"
  card-slate: "#1B2835"
  electric-cyan: "#35C6D9"
  ice-white: "#EAF1F4"
  cool-gray: "#A8B5BF"
  background: "#101820"
  on-background: "#EAF1F4"
  surface: "#101820"
  surface-container: "#1B2835"
  surface-container-high: "#17232D"
  surface-container-highest: "#293949"
  on-surface: "#EAF1F4"
  on-surface-variant: "#A8B5BF"
  outline: "#5C7185"
  outline-variant: "#293949"
  primary: "#35C6D9"
  on-primary: "#101820"
  primary-container: "#00363D"
  on-primary-container: "#97F0FF"
  secondary: "#6497B1"
  on-secondary: "#101820"
  secondary-container: "#003547"
  on-secondary-container: "#BFE9FF"
  success: "#21C45D"
  on-success: "#002109"
  error: "#FF5451"
  on-error: "#410004"
```

## Typography

A focused pairing of **Space Grotesk** for display and section headings with **Inter** for body copy, navigation, and metadata, plus **JetBrains Mono** sparingly for technical labels and system identifiers. Space Grotesk brings geometric precision and editorial character to headlines, while Inter ensures crisp legibility across dense project descriptions and mobile viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop layouts use a controlled **12-column grid** inside a `1280px` max-width container (designed for `1440px` reference viewports) with generous vertical section breathing room. Mobile layouts (`390px` reference) collapse into a **single-column vertical flow** with `20px` horizontal page margins and compact `64px` section spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 96px
  page-margin-mobile: 20px
  page-margin-desktop: 48px
```

## Elevation & Depth

Hierarchy is established through **tonal layering and subtle blue-gray borders** rather than drop shadows or heavy blur. Base canvas sits at `#101820`, secondary sections and elevated inputs sit at `#17232D`, primary card surfaces sit at `#1B2835` with a `1px` `#293949` border, and interactive hover states highlight with a `#35C6D9` Electric Cyan border tint. Avoid backdrop-blur glassmorphism and glowing neon blobs.

## Shapes

Clean architectural corners: small radius (`6px`) for badges and tags, medium (`10px`) for buttons and form inputs, and large (`16px`) for project cards and discipline containers.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, analytical, and restrained. Interactive controls respond in `150ms` with color and subtle border transitions; cards and workflow nodes use subtle `transform` shifts on hover without layout-shifting animations. Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Language:** All visible UI copy is written in clear, natural Argentine/neutral Spanish.
- **Tone:** Analytical, practical, credible, and approachable. Positions Lautaro as an advanced Information Systems Engineering student who understands problems and processes first, then chooses the right combination of software, automation, and AI to solve them—never overclaiming senior consultancy or enterprise architecture titles.
- **Capitalisation:** Sentence case for headings, buttons, and descriptions; uppercase tracking reserved strictly for the single hero eyebrow label.
- **Action Labels:** Clear, outcome-oriented verbs ("Explorar proyectos", "Conocer más sobre mí", "Conectemos", "Contactarme", "Ver sitio en vivo").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
