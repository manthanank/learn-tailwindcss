# Learn Tailwind CSS 🌊

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tailwind CSS Version](https://img.shields.io/badge/Tailwind_CSS-4.3+-06B6D4.svg?logo=tailwindcss)](https://tailwindcss.com)
[![CI](https://github.com/TheLearningHubOrg/learn-tailwindcss/actions/workflows/ci.yml/badge.svg)](https://github.com/TheLearningHubOrg/learn-tailwindcss/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/TheLearningHubOrg/learn-tailwindcss)](https://github.com/TheLearningHubOrg/learn-tailwindcss/releases)
[![CSS-first config](https://img.shields.io/badge/config-CSS--first_@theme-purple.svg)](https://tailwindcss.com/docs/theme)
[![Examples: HTML and CSS](https://img.shields.io/badge/examples-HTML_+_CSS-E34F26.svg?logo=html5)](site/)

**From your first utility class to staff-level Tailwind CSS design systems, built on the v4 engine.**  
Utility-first CSS, the CSS-first `@theme` configuration, responsive and container-query layouts, variants, dark mode with OKLCH tokens, component patterns, the Oxide build pipeline and a 50-question interview handbook.

[Getting Started](#1-stage-1-utility-first-foundations--the-v4-toolchain) • [Layout](#2-stage-2-core-utilities-layout--responsive-design) • [Variants](#3-stage-3-variants-states--container-queries) • [Theming](#4-stage-4-dark-mode-oklch-theming--design-tokens) • [Components](#5-stage-5-components-cva--the-cn-pattern) • [Engine](#6-stage-6-the-v4-engine-plugins--build-optimization) • [Interview Prep](#7-stage-7-staff-tailwind-css-frontend-interview-handbook--cheatsheet)

<br/>

<a href="https://www.buymeacoffee.com/manthanank">
  <img src="public/bmc-button.svg" alt="Buy Me A Coffee" width="180">
</a>

</div>

---

> **Which language do the examples use?** HTML and CSS. Tailwind is a CSS framework: its input is your markup plus one CSS entry file, and its output is a plain stylesheet. Every example in Stages 1-3 is an HTML snippet or a CSS file that you can paste into the [starter project](site/) and build. The only JavaScript in the repo is a few lines of inline script in [`site/states.html`](site/states.html) and the build-output test in [`tests/build.test.mjs`](tests/build.test.mjs), which uses Node's built-in test runner because the Tailwind compiler itself ships through npm. Component-library sections later in the guide show framework code (JSX, Vue templates) only where the pattern exists to serve that framework.

## 🗺️ 7-Stage Pedagogical Roadmap

```mermaid
flowchart LR
    S1["Stage 1: Foundations and toolchain"] --> S2["Stage 2: Utilities and layout"]
    S2 --> S3["Stage 3: Variants and container queries"]
    S3 --> S4["Stage 4: Theming and dark mode"]
    S4 --> S5["Stage 5: Components and CVA"]
    S5 --> S6["Stage 6: Engine and build"]
    S6 --> M["Masterclasses M1"]
    M --> S7["Stage 7: Staff Interview Handbook"]
```

| Stage | Focus Domain | Core Concepts & Engineering Outcomes |
| :--- | :--- | :--- |
| **Stage 1** | **Utility-First Foundations & the v4 Toolchain** | Install with `@tailwindcss/cli`, `@tailwindcss/vite` or `@tailwindcss/postcss`; `@import "tailwindcss"`; how the scanner turns class names into rules; `source(none)`, `@source`, `@source inline()`; Preflight and the `theme, base, components, utilities` cascade layers; `@theme` tokens; the `--spacing` scale. Outcome: a static page built from an entry CSS file you understand line by line. |
| **Stage 2** | **Core Utilities, Layout & Responsive Design** | Spacing, sizing, `size-*`, typography with line-height modifiers, colours with `/opacity` modifiers and `color-mix()`, borders and rings, Flexbox, Grid with arbitrary tracks, `grid-rows-subgrid`, `aspect-*`, positioning and stacking, mobile-first `sm:`…`2xl:` plus `max-*` ranges, arbitrary values and `bg-(--var)` shorthand. Outcome: a responsive application shell and card grids with no custom CSS. |
| **Stage 3** | **Variants, States & Container Queries** | Variant stacking order, `hover:` gated by `@media (hover: hover)`, `focus-visible:`, `group-*`, `peer-*`, named groups and peers, `has-*`, `not-*`, `in-*`, `aria-*`, `data-*`, `open:`, pseudo-elements, `@container` with `@md:` and `@min-[…]:`, `motion-reduce:`, `starting:`, `@custom-variant`. Outcome: interactive components (floating labels, plan pickers, toggles, disclosure panels) driven by CSS state. |
| **Stage 4** | **Dark Mode, OKLCH Theming & Design Tokens** | `dark:` with `prefers-color-scheme`, a class-based `@custom-variant dark`, theme toggles that avoid a flash of the wrong theme, OKLCH palettes, semantic tokens as CSS variables. |
| **Stage 5** | **Components, CVA & the cn() Pattern** | Extracting components instead of `@apply`, `clsx` plus `tailwind-merge`, Class Variance Authority variant tables and compound variants. |
| **Stage 6** | **The v4 Engine, Plugins & Build Optimization** | The Oxide scanner, Lightning CSS post-processing, `@utility` and `@plugin`, framework integrations and bundle analysis. |
| **Masterclasses** | **Production UI component gallery** | Data tables, navigation headers, drawers, product cards, metric grids, settings pages and disclosure widgets built from utilities. |
| **Stage 7** | **Staff Interview Handbook** | 50 interview Q&As across core concepts, internals, architecture and scenarios, plus a one-page cheatsheet. |

---

## 🆕 Tailwind CSS Versions, What's New & Migration

### V.1 Release Timeline

```mermaid
timeline
    title Tailwind CSS releases that matter for this guide
    section 1.x and 2.x (2019-2021)
      1.0 (May 2019) : tailwind.config.js and the utility-first workflow
      2.0 (Nov 2020) : dark variant and an extended palette
      2.1 (2021) : Just-in-Time engine available as opt-in
    section 3.x (2021-2023)
      3.0 (Dec 2021) : JIT always on, arbitrary values everywhere
      3.4 (Dec 2023) : has-*, subgrid, size-*, dvh units
    section 4.x (2025-2026)
      4.0 (Jan 2025) : Oxide engine, CSS-first @theme, automatic source detection
      4.1 (Apr 2025) : text-shadow, mask utilities, @source inline and @source not
      4.2 (Feb 2026) : block and inline logical utilities, webpack plugin, new palettes
      4.3 (May 2026, current stable line) : scrollbar utilities, @container-size, zoom
```

### V.2 Compatibility Matrix

| Tailwind CSS | Released | Status | Browsers the output targets | Tooling | Notes |
| --- | --- | --- | --- | --- | --- |
| 4.3.x | May 2026 (4.3.3 in July 2026) | Current stable | Safari 16.4+, Chrome 111+, Firefox 128+ | Node 20+; `@tailwindcss/cli`, `/vite`, `/postcss`, `/webpack` | This guide and the starter target 4.3. |
| 4.2.x | Feb 2026 | Superseded by 4.3 | Same as 4.3 | Adds `@tailwindcss/webpack` | Deprecates `start-*`/`end-*` in favour of `inset-s-*`/`inset-e-*`. |
| 4.0-4.1 | Jan-Apr 2025 | Superseded | Same as 4.3 | Node 20+ for the upgrade tool | Output relies on cascade layers, `@property` and `color-mix()`. |
| 3.4.x | Dec 2023 | Legacy, no new features | Older browsers, including Safari 15 | `tailwindcss` as a PostCSS plugin plus `tailwind.config.js` | Stay here only if you must support browsers older than the v4 floor. |

The browser floor is the real migration constraint. v4 output uses native cascade layers, registered custom properties (`@property`) and `color-mix()`. If analytics show meaningful traffic on Safari 15 or older Chromium, v3.4 is still the right choice for that product.

### V.3 What's New in 4.3 (current stable)

v4 is a rewrite, so most of what a v3 user notices arrived in 4.0. The 4.1-4.3 minors add utilities on top of the same engine. Each feature below shows the v3 way and the v4 way.

#### CSS-first configuration with `@theme`

Design tokens move from a JavaScript object into CSS variables. Every variable in `@theme` both creates utilities and is emitted as a real custom property you can read anywhere.

```js
// v3: tailwind.config.js
module.exports = {
  content: ["./src/**/*.html"],
  theme: { extend: { colors: { brand: { 600: "#4f46e5" } } } },
};
```

```css
/* v4: src/app.css */
@import "tailwindcss";

@theme {
  --color-brand-600: oklch(0.55 0.21 265);
}
```

#### One import instead of three directives

```css
/* v3 */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

```css
/* v4 */
@import "tailwindcss";
```

#### Automatic source detection

v3 needed a `content` array. v4 scans the project from the working directory, skips anything in `.gitignore`, binary files and `node_modules`, and lets you narrow or extend the scan in CSS.

```js
// v3
content: ["./site/**/*.html", "./src/**/*.js"],
```

```css
/* v4: scan only site/, ignore everything else */
@import "tailwindcss" source(none);
@source "../site";
```

#### Dynamic spacing and numeric utilities

v3 only knew the spacing keys listed in the config (`p-13` did nothing). v4 derives every spacing utility from one `--spacing` variable, so any multiple works.

```html
<!-- v3: needed p-[3.25rem] -->
<!-- v4: p-13 compiles to padding: calc(var(--spacing) * 13) -->
<div class="p-13 grid-cols-15 w-29"></div>
```

#### Custom utilities and variants in CSS

```js
// v3: a plugin
plugin(({ addUtilities }) => addUtilities({ ".surface": { borderRadius: "1rem" } }));
```

```css
/* v4 */
@utility surface {
  border-radius: var(--radius-2xl);
}
@custom-variant theme-midnight (&:where([data-theme=midnight] *));
```

#### Container queries in core

v3 needed `@tailwindcss/container-queries`. v4 ships `@container`, `@sm:` … `@7xl:`, `@max-*` and `@min-[…]` out of the box (Stage 3.7).

#### Safelisting moves into CSS (4.1)

```js
// v3
safelist: ["bg-status-ok", "bg-status-warn", "bg-status-fail"],
```

```css
/* v4.1+: brace expansion generates all six classes */
@source inline("{bg,text}-status-{ok,warn,fail}");
```

#### Scrollbar utilities (4.3)

```html
<!-- before 4.3: arbitrary properties -->
<div class="[scrollbar-width:thin] [scrollbar-color:var(--color-slate-700)_transparent]"></div>
<!-- 4.3 -->
<div class="scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"></div>
```

#### Block and inline logical utilities (4.2)

```html
<!-- before 4.2 -->
<p class="pt-4 pb-2">Physical top and bottom padding</p>
<!-- 4.2: follows the writing mode, so vertical text and RTL layouts stay correct -->
<p class="pbs-4 pbe-2">Logical block-start and block-end padding</p>
```

### V.4 Migration Guide (3.4 → 4.3)

Run the official upgrade tool on a clean branch. It needs Node 20 or newer, rewrites your CSS entry file, migrates `tailwind.config.js` into `@theme` where it can, renames changed utilities in your templates and updates dependencies.

```bash
git switch -c chore/tailwind-v4
npx @tailwindcss/upgrade
git diff --stat            # review every rewritten template
npm run build && npm test
```

If you upgrade by hand, change the integration first:

```bash
# PostCSS projects
npm uninstall autoprefixer postcss-import
npm install -D tailwindcss@latest @tailwindcss/postcss@latest
# Vite projects (preferred: faster than the PostCSS route)
npm install -D tailwindcss@latest @tailwindcss/vite@latest
# CLI projects
npm install -D tailwindcss@latest @tailwindcss/cli@latest
```

```js
// postcss.config.mjs: v4 handles imports and vendor prefixes itself
export default { plugins: { "@tailwindcss/postcss": {} } };
```

```css
/* Keep a v3 JavaScript config working while you migrate token by token. */
@import "tailwindcss";
@config "../tailwind.config.js";
```

Then sweep templates for the renamed utilities in V.5. A search for `shadow-sm`, `rounded-sm`, `blur-sm`, `outline-none` and bare `ring` finds most of the visual changes.

### V.5 Deprecations & Breaking Changes

| Version | Deprecated / removed | Replacement | What breaks and how to fix it |
| --- | --- | --- | --- |
| 4.0 | `@tailwind base/components/utilities` | `@import "tailwindcss"` | Old directives are ignored; nothing is generated. |
| 4.0 | `tailwindcss` as a PostCSS plugin | `@tailwindcss/postcss` | Build error telling you to install the new package. |
| 4.0 | `content`, `safelist`, `corePlugins`, `separator` in JS config | Automatic detection, `@source`, `@source inline()` | `corePlugins` and `separator` have no CSS equivalent; drop them. |
| 4.0 | `shadow-sm`, `shadow` | `shadow-xs`, `shadow-sm` | The scale shifted down one step. Unmigrated cards look heavier. Same for `blur-*`, `drop-shadow-*` and `rounded-*` (`rounded` → `rounded-sm`, `rounded-sm` → `rounded-xs`). |
| 4.0 | `outline-none` meaning "invisible but kept in forced-colors mode" | `outline-hidden` | `outline-none` now sets `outline-style: none`, which also removes the outline in Windows High Contrast. |
| 4.0 | `ring` = 3px blue-500 | `ring-3` plus an explicit colour | Bare `ring` is now 1px `currentColor`. |
| 4.0 | `bg-opacity-*`, `text-opacity-*`, `border-opacity-*` | Opacity modifier: `bg-black/50` | The old classes produce no CSS at all. |
| 4.0 | `flex-shrink-*`, `flex-grow-*`, `overflow-ellipsis`, `decoration-slice` | `shrink-*`, `grow-*`, `text-ellipsis`, `box-decoration-slice` | The legacy names still compile in 4.3, but new code should use the short names. |
| 4.0 | `bg-gradient-to-*` | `bg-linear-to-*` | Still compiles; `bg-radial` and `bg-conic` join it. |
| 4.0 | Default border colour `gray-200` | `currentColor` | Bare `border` takes the text colour. Add a colour (`border-slate-200`) everywhere you use `border`. |
| 4.0 | `space-x/y-*` selector `> :not([hidden]) ~ :not([hidden])` | `:where(& > :not(:last-child))` with block-end margin | Layouts that relied on the old margin direction shift. Prefer `flex`/`grid` with `gap-*`. |
| 4.0 | `hover:` applies on touch devices | `hover:` wrapped in `@media (hover: hover)` | Tap-to-reveal patterns stop working on phones; use `focus-visible:` or `active:` too. |
| 4.0 | Variant stacking right-to-left (`first:*:pt-0`) | Left-to-right (`*:first:pt-0`) | Reverse the order of stacked variants that involve `*` or `group`. |
| 4.0 | `!` important prefix (`!p-0`) | Suffix (`p-0!`) | The prefix form still works but is deprecated. |
| 4.0 | `bg-[--brand]` CSS variable shorthand | `bg-(--brand)` | Square brackets now need the full `var()`: `bg-[var(--brand)]`. |
| 4.0 | `theme(colors.slate.700)` in CSS | `var(--color-slate-700)` | `theme()` still resolves, but variables work at runtime too. |
| 4.0 | Sass, Less and Stylus as preprocessors | Plain CSS with native nesting | Tailwind v4 is the preprocessor; running it inside Sass is not supported. |
| 4.1 | `bg-left-top`, `object-left-top` (and other side-corner orders) | `bg-top-left`, `object-top-left` | Deprecated names still compile. |
| 4.2 | `start-*`, `end-*` | `inset-s-*`, `inset-e-*` | Deprecated names still compile. |

---

## 📋 Table of Contents

- [🆕 Tailwind CSS Versions, What's New & Migration](#-tailwind-css-versions-whats-new--migration)
  - [V.1 Release Timeline](#v1-release-timeline)
  - [V.2 Compatibility Matrix](#v2-compatibility-matrix)
  - [V.3 What's New in 4.3 (current stable)](#v3-whats-new-in-43-current-stable)
  - [V.4 Migration Guide (3.4 → 4.3)](#v4-migration-guide-34--43)
  - [V.5 Deprecations & Breaking Changes](#v5-deprecations--breaking-changes)
- [1. Stage 1: Utility-First Foundations & the v4 Toolchain](#1-stage-1-utility-first-foundations--the-v4-toolchain)
  - [1.1 What Tailwind Is and the Problem It Solves](#11-what-tailwind-is-and-the-problem-it-solves)
  - [1.2 Installing Tailwind v4: CLI, Vite and PostCSS](#12-installing-tailwind-v4-cli-vite-and-postcss)
  - [1.3 The Starter Project Tour](#13-the-starter-project-tour)
  - [1.4 Reading a Utility Class: Anatomy & the Generated CSS](#14-reading-a-utility-class-anatomy--the-generated-css)
  - [1.5 How a Class Becomes CSS: Source Detection and the Build Pipeline](#15-how-a-class-becomes-css-source-detection-and-the-build-pipeline)
  - [1.6 Preflight and the Cascade Layers](#16-preflight-and-the-cascade-layers)
  - [1.7 The Theme: Design Tokens as CSS Variables](#17-the-theme-design-tokens-as-css-variables)
  - [1.8 The Spacing Scale and Dynamic Values](#18-the-spacing-scale-and-dynamic-values)
  - [1.9 Pitfalls](#19-pitfalls)
  - [1.10 Best Practices](#110-best-practices)
  - [1.11 Hands-on Exercise](#111-hands-on-exercise)
- [2. Stage 2: Core Utilities, Layout & Responsive Design](#2-stage-2-core-utilities-layout--responsive-design)
  - [2.1 The Box Model: Spacing, Sizing and Logical Properties](#21-the-box-model-spacing-sizing-and-logical-properties)
  - [2.2 Typography](#22-typography)
  - [2.3 Colours, Opacity Modifiers and `color-mix()`](#23-colours-opacity-modifiers-and-color-mix)
  - [2.4 Borders, Radius, Shadows and Rings](#24-borders-radius-shadows-and-rings)
  - [2.5 Flexbox](#25-flexbox)
  - [2.6 Responsive Design: Mobile-First Breakpoints](#26-responsive-design-mobile-first-breakpoints)
  - [2.7 CSS Grid and Application Shells](#27-css-grid-and-application-shells)
  - [2.8 Subgrid and Aspect Ratio](#28-subgrid-and-aspect-ratio)
  - [2.9 Positioning, Stacking and Overflow](#29-positioning-stacking-and-overflow)
  - [2.10 Arbitrary Values, Arbitrary Properties and CSS Variables](#210-arbitrary-values-arbitrary-properties-and-css-variables)
  - [2.11 Pitfalls](#211-pitfalls)
  - [2.12 Best Practices](#212-best-practices)
  - [2.13 Hands-on Exercise](#213-hands-on-exercise)
- [3. Stage 3: Variants, States & Container Queries](#3-stage-3-variants-states--container-queries)
  - [3.1 How Variants Work: Prefixes, Stacking and Order](#31-how-variants-work-prefixes-stacking-and-order)
  - [3.2 Interactive Pseudo-Classes: hover, focus, focus-visible, active, disabled](#32-interactive-pseudo-classes-hover-focus-focus-visible-active-disabled)
  - [3.3 Parent State with `group`](#33-parent-state-with-group)
  - [3.4 Sibling State with `peer`](#34-sibling-state-with-peer)
  - [3.5 Parent Selectors: `has-*`, `not-*` and `in-*`](#35-parent-selectors-has--not--and-in-)
  - [3.6 Attribute Variants: `aria-*`, `data-*`, `open` and `inert`](#36-attribute-variants-aria--data--open-and-inert)
  - [3.7 Container Queries](#37-container-queries)
  - [3.8 Pseudo-Elements: `before`, `after`, `placeholder`, `file`, `marker`, `selection`](#38-pseudo-elements-before-after-placeholder-file-marker-selection)
  - [3.9 Media and Feature Variants](#39-media-and-feature-variants)
  - [3.10 Child and Descendant Variants: `*:` and `**:`](#310-child-and-descendant-variants--and-)
  - [3.11 Custom Variants with `@custom-variant`](#311-custom-variants-with-custom-variant)
  - [3.12 Pitfalls](#312-pitfalls)
  - [3.13 Best Practices](#313-best-practices)
  - [3.14 Hands-on Exercise](#314-hands-on-exercise)
- [4. Stage 4: Dark Mode, OKLCH Theming & Design Tokens](#4-stage-4-dark-mode-oklch-theming--design-tokens)
  - [4.1 Theme Switching: System Preference vs a Manual Toggle](#41-theme-switching-system-preference-vs-a-manual-toggle)
- [5. Stage 5: Components, CVA & the cn() Pattern](#5-stage-5-components-cva--the-cn-pattern)
  - [5.1 The `cn()` Helper: Safe Merging of Conflicting Classes](#51-the-cn-helper-safe-merging-of-conflicting-classes)
  - [5.2 Building Variant APIs with Class Variance Authority (CVA)](#52-building-variant-apis-with-class-variance-authority-cva)
- [6. Stage 6: The v4 Engine, Plugins & Build Optimization](#6-stage-6-the-v4-engine-plugins--build-optimization)
  - [6.1 The Oxide Engine and CSS-First Configuration](#61-the-oxide-engine-and-css-first-configuration)
- [M1. Masterclass: Production UI Component Gallery](#m1-masterclass-production-ui-component-gallery)
  - [M1.1 How the Components Are Composed](#m11-how-the-components-are-composed)
  - [M1.2 Data Table with Status Badges](#m12-data-table-with-status-badges)
  - [M1.3 Glass Navigation Header](#m13-glass-navigation-header)
  - [M1.4 Slide-Over Drawer with Backdrop](#m14-slide-over-drawer-with-backdrop)
  - [M1.5 Product Card with Variant Pills and Rating](#m15-product-card-with-variant-pills-and-rating)
  - [M1.6 Metrics Sparkline Grid](#m16-metrics-sparkline-grid)
  - [M1.7 Settings and API Key Management Page](#m17-settings-and-api-key-management-page)
  - [M1.8 Disclosure FAQ with details and summary](#m18-disclosure-faq-with-details-and-summary)
- [7. Stage 7: Staff Tailwind CSS Frontend Interview Handbook & Cheatsheet](#7-stage-7-staff-tailwind-css-frontend-interview-handbook--cheatsheet)
  - [7.1 Core Concepts (Q1-Q10)](#71-core-concepts-q1-q10)
  - [7.2 Internals & Performance (Q11-Q20)](#72-internals--performance-q11-q20)
  - [7.3 Architecture & Design (Q21-Q30)](#73-architecture--design-q21-q30)
  - [7.4 Scenario & Debugging Questions (Q31-Q50)](#74-scenario--debugging-questions-q31-q50)
  - [7.5 Staff Cheatsheet](#75-staff-cheatsheet)
- [🧪 Example Projects](#-example-projects)
- [📝 Cheat Sheets](#-cheat-sheets)
- [📚 Resources](#-resources)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🙏 Acknowledgments](#-acknowledgments)
- [🌐 Connect with me](#-connect-with-me)
- [☕ Support](#-support)

---

## 1. Stage 1: Utility-First Foundations & the v4 Toolchain

This stage explains what a utility class is, installs Tailwind CSS v4 three different ways, and walks through the starter project's entry stylesheet one directive at a time. You need basic HTML and CSS (selectors, the box model, media queries). At the end you can build a styled static page, predict the CSS rule any class produces, and control exactly which files the compiler reads.

```mermaid
flowchart TD
    A["HTML, JSX, Vue, Blade files"] -->|"read as plain text"| B["Oxide scanner"]
    C["src/app.css: @import, @theme, @source, @utility"] --> D["Tailwind compiler"]
    B -->|"candidate class names"| D
    D -->|"only the classes it found"| E["Generated CSS in layers"]
    E --> F["Lightning CSS: nesting, prefixes, minify"]
    F --> G["site/assets/app.css"]
```

### 1.1 What Tailwind Is and the Problem It Solves

Tailwind CSS is a compiler that turns small, single-purpose class names written in your markup into a stylesheet. `p-6` becomes `padding: calc(var(--spacing) * 6)`, `flex` becomes `display: flex`, `md:grid-cols-3` becomes a grid rule inside a `min-width: 48rem` media query. You compose those classes in HTML instead of writing a new selector for every component.

Hand-written semantic CSS (`.user-card`, `.user-card__header--active`) has three recurring costs on a growing codebase:

1. **The stylesheet only grows.** Each feature adds selectors. Nobody deletes old ones because nobody can prove they are unused.
2. **Changes leak.** A rule written for one page matches markup on another, or a more specific selector elsewhere silently wins.
3. **Naming is a design decision you make hundreds of times.** Two developers produce `.card-title` and `.card__heading` for the same thing.

Utilities change the economics. The set of utilities is finite and shared, so the 200th component mostly reuses classes the first 199 already generated. Styles live on the element they affect, so deleting markup deletes its styling. And because every utility is one class in one layer, there is no specificity contest to lose.

```mermaid
flowchart LR
    subgraph semantic["Semantic CSS (BEM)"]
        H1["HTML"] -->|"class name per component"| C1[".card__header--active"]
        C1 -->|"new rules for every feature"| B1["Stylesheet grows with features"]
    end
    subgraph utility["Utility-first CSS"]
        H2["HTML"] -->|"composes shared utilities"| U["flex p-4 rounded-xl"]
        U -->|"scanner emits only used classes"| B2["Stylesheet levels off"]
    end
```

| Approach | Where styles live | Dead-code removal | Runtime cost | Typical failure |
| --- | --- | --- | --- | --- |
| Semantic CSS / BEM | Separate `.css` files | Manual, risky | None | Selector sprawl, specificity fights |
| CSS Modules | `.module.css` next to the component | Per-file, when the component is deleted | None | Duplicated declarations across modules |
| CSS-in-JS with runtime (styled-components, Emotion) | JS files | Automatic with the component | Style injection at render time; awkward with React Server Components | Hydration cost, large client bundles |
| Tailwind CSS | Class attributes in markup | Automatic: unused classes are never generated | None: output is a static stylesheet | Long class lists, dynamic class names the scanner cannot see |

Tailwind is not "inline styles with extra steps". Inline `style` attributes cannot express hover states, media queries, container queries, pseudo-elements or dark mode, and they bypass any design scale. Every Tailwind utility reads from tokens (`--spacing`, `--color-*`, `--radius-*`), so a team changing `--color-brand-600` changes it everywhere.

### 1.2 Installing Tailwind v4: CLI, Vite and PostCSS

Tailwind v4 ships as the `tailwindcss` package plus one integration package. Pick the integration that matches your build. All three read the same CSS entry file, so switching later costs one config change.

| Integration | Package | Use it when | Notes |
| --- | --- | --- | --- |
| Standalone CLI | `@tailwindcss/cli` | Static sites, server-rendered apps (Rails, Django, Laravel), anything without a JS bundler | The starter project uses this. A standalone executable with no Node dependency is also published on the Tailwind GitHub releases. |
| Vite plugin | `@tailwindcss/vite` | React, Vue, Svelte, Astro, SolidJS on Vite | Fastest integration; hooks into Vite's module graph. |
| PostCSS plugin | `@tailwindcss/postcss` | Next.js, Angular CLI, any toolchain that already runs PostCSS | v4 handles `@import` and vendor prefixes, so drop `postcss-import` and `autoprefixer`. |
| webpack plugin (4.2+) | `@tailwindcss/webpack` | webpack projects that do not want a PostCSS step | Newer; the PostCSS route also works on webpack. |

**CLI** (what this repository does):

```bash
npm install -D tailwindcss @tailwindcss/cli
npx tailwindcss -i ./src/app.css -o ./site/assets/app.css --watch    # development
npx tailwindcss -i ./src/app.css -o ./site/assets/app.css --minify   # production
```

**Vite:**

```bash
npm install -D tailwindcss @tailwindcss/vite
```

```js
// vite.config.js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});
```

**PostCSS:**

```bash
npm install -D tailwindcss @tailwindcss/postcss postcss
```

```js
// postcss.config.mjs
export default {
  plugins: { "@tailwindcss/postcss": {} },
};
```

In every case the CSS entry file starts the same way:

```css
@import "tailwindcss";
```

There is no `tailwind.config.js` to create. Configuration lives in CSS (Stage 1.7).

### 1.3 The Starter Project Tour

The repository root is a small but complete Tailwind project: three HTML pages, one CSS entry file, a build-output test suite, and a Docker image that serves the result with nginx.

```text
learn-tailwindcss/
├── src/app.css              # the only file Tailwind reads as configuration
├── site/
│   ├── index.html           # Stage 1: page shell, profile card, exercise 1
│   ├── layout.html          # Stage 2: app shell, stats grid, subgrid, exercise 2
│   ├── states.html          # Stage 3: group, peer, has, aria, @container, exercise 3
│   └── assets/app.css       # build output (git-ignored)
├── tests/build.test.mjs     # asserts on the generated CSS
├── docker/nginx.conf        # static file server config, /health endpoint
├── Dockerfile               # node:24-alpine build stage -> nginx-unprivileged runtime
└── package.json             # build, dev and test scripts
```

```bash
git clone https://github.com/TheLearningHubOrg/learn-tailwindcss.git
cd learn-tailwindcss
npm ci
npm run dev          # rebuilds site/assets/app.css on every save
# open site/index.html in a browser, or serve the folder:
npx serve site       # any static server works
npm test             # production build + 14 assertions on the output
```

The entry file, [`src/app.css`](src/app.css):

```css
@import "tailwindcss" source(none);
@source "../site";
@source inline("{bg,text}-status-{ok,warn,fail}");

@theme {
  --font-display: "Inter", ui-sans-serif, system-ui, sans-serif;

  --color-brand-50: oklch(0.97 0.02 265);
  --color-brand-100: oklch(0.93 0.04 265);
  --color-brand-500: oklch(0.62 0.19 265);
  --color-brand-600: oklch(0.55 0.21 265);
  --color-brand-700: oklch(0.48 0.2 265);

  --color-status-ok: oklch(0.72 0.17 150);
  --color-status-warn: oklch(0.8 0.16 80);
  --color-status-fail: oklch(0.64 0.22 25);

  --breakpoint-3xl: 120rem;
}

@layer base {
  html {
    @apply bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100;
  }

  :focus-visible {
    @apply outline-2 outline-offset-2 outline-brand-500;
  }
}

@utility surface {
  background-color: var(--color-white);
  border: 1px solid var(--color-slate-200);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-sm);

  @variant dark {
    background-color: var(--color-slate-900);
    border-color: var(--color-slate-800);
  }
}
```

| Line / API | Role | What happens at build time |
| :--- | :--- | :--- |
| `@import "tailwindcss"` | Loads the framework | Pulls in `theme.css` (default tokens), `preflight.css` (the reset) and `utilities.css`, and declares the layer order `theme, base, components, utilities`. |
| `source(none)` | Turns off automatic detection | Without it the scanner would also read `README.md` and `tests/`, and every class this guide mentions would land in the bundle. The test suite checks that `backdrop-blur-xl`, which appears only in this README, is absent. |
| `@source "../site"` | Adds a scan root | Paths are relative to the CSS file. Every file under `site/` is read as text. |
| `@source inline("…")` | Safelist | Brace expansion produces `bg-status-ok`, `bg-status-warn`, `bg-status-fail` and the three `text-` versions, even though no page writes `text-status-ok`. |
| `@theme { --color-brand-600: … }` | Defines a token | Emits `--color-brand-600` on `:root` in the `theme` layer and makes `bg-brand-600`, `text-brand-600`, `border-brand-600`, `ring-brand-600` and every other colour utility available. |
| `--breakpoint-3xl: 120rem` | Adds a breakpoint | Creates the `3xl:` variant alongside `sm:` … `2xl:`. |
| `@layer base { … }` | Element defaults | Rules here lose to any utility, because `base` comes before `utilities` in the layer order. |
| `@apply` | Reuses utilities in CSS | Copies the declarations of those utilities into this rule. Fine for element defaults; Stage 5 explains why not to build components with it. |
| `@utility surface { … }` | Custom utility | Registers `surface` as a first-class utility in the `utilities` layer. It is only emitted if a page uses it, and it accepts variants: `hover:surface`, `md:surface`. |
| `@variant dark { … }` | Applies a variant inside CSS | Wraps the nested declarations in whatever `dark` means in this project (here `@media (prefers-color-scheme: dark)`). |

### 1.4 Reading a Utility Class: Anatomy & the Generated CSS

Almost every class follows the same grammar:

```text
[variant:]...[variant:]  [-]utility[-value]  [/modifier]  [!]
     md:hover:              -mt   -4                       
                              bg   -brand-600  /50
                              text -sm         /relaxed
                              p    -[13px]                 !
```

- **Utility** names the CSS property family: `p` (padding), `mt` (margin-top), `bg` (background-color), `text` (font size or colour, depending on the value).
- **Value** is a theme key (`brand-600`, `sm`, `xl`), a number on the spacing scale (`4`, `13`), a fraction (`1/2`), a keyword (`full`, `screen`, `auto`), or an arbitrary value in brackets (`[13px]`).
- **Modifier** after a slash: opacity for colours (`bg-black/50`), line height for font sizes (`text-sm/6`).
- **Variants** before colons: conditions such as `hover:`, `md:`, `dark:` (Stage 3).
- A leading `-` negates (`-mt-4`), a trailing `!` adds `!important`.

The profile card in [`site/index.html`](site/index.html) uses only these building blocks:

```html
<article id="profile-card" class="mx-auto max-w-sm p-6 surface transition hover:-translate-y-0.5 hover:shadow-lg">
  <div class="flex items-center gap-4">
    <div class="grid size-12 place-items-center rounded-full bg-brand-600 text-lg font-bold text-white ring-4 ring-brand-100 dark:ring-brand-700/40">
      ER
    </div>
    <div>
      <h2 class="text-base font-semibold tracking-tight">Elena Rostova</h2>
      <p class="text-xs font-medium text-slate-500 dark:text-slate-400">Principal Systems Architect</p>
    </div>
  </div>
  <p class="mt-4 text-sm/relaxed text-slate-600 dark:text-slate-300">
    Designs fault-tolerant services and low-latency data pipelines.
  </p>
  <div class="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
    <span class="font-mono text-xs text-brand-600 dark:text-brand-500">node-04</span>
    <button type="button" class="rounded-lg bg-brand-600 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-700">
      View telemetry
    </button>
  </div>
</article>
```

| Class | Generated CSS (v4.3) | Why it is there |
| :--- | :--- | :--- |
| `mx-auto max-w-sm` | `margin-inline: auto; max-width: var(--container-sm)` (24rem) | Centres a card that never grows wider than 24rem. |
| `p-6` | `padding: calc(var(--spacing) * 6)` = 1.5rem | 24px of padding on the 4px grid. |
| `surface` | The custom `@utility` from `app.css` | Background, border, radius and shadow in one project-specific class. |
| `transition` | `transition-property: color, background-color, …, transform, translate, scale, rotate, …` plus default duration and easing | Animates the hover lift and shadow. |
| `hover:-translate-y-0.5` | `@media (hover: hover) { .…:hover { translate: 0 calc(var(--spacing) * -0.5) } }` | A 2px lift, only on devices that can hover. |
| `grid size-12 place-items-center` | `display: grid; width/height: calc(var(--spacing) * 12); place-items: center` | A 48px square that centres the initials. |
| `ring-4 ring-brand-100` | `box-shadow` with a 4px spread in `--color-brand-100` | A halo that does not change layout, unlike a border. |
| `dark:ring-brand-700/40` | `@media (prefers-color-scheme: dark)` wrapping a `color-mix()` at 40% | Dimmer halo on dark backgrounds. |
| `text-sm/relaxed` | `font-size: var(--text-sm); line-height: var(--leading-relaxed)` | Font size and line height in one class. |
| `border-t border-slate-200 pt-4` | Top border width, its colour, and top padding | A divider. In v4 a border without a colour class uses `currentColor`. |
| `type="button"` | Not Tailwind, but required | A `<button>` inside a form defaults to `type="submit"`. |

To check any row yourself, run `npm run build`, open `site/assets/app.css`, and search for the class name with its escapes, for example `.hover\:-translate-y-0\.5`.

### 1.5 How a Class Becomes CSS: Source Detection and the Build Pipeline

The scanner does not run your code, parse your templates, or understand your framework. It reads each source file as plain text, splits it into tokens that could be class names, and keeps the ones that match a known utility or variant. That design is why it is fast and why it works with any template language. It also explains every "my class does not work" bug.

```mermaid
sequenceDiagram
    participant Dev as You
    participant CLI as tailwindcss CLI
    participant Scan as Oxide scanner
    participant Core as Compiler
    participant LCSS as Lightning CSS
    Dev->>CLI: npm run build
    CLI->>Core: parse src/app.css
    Core->>Scan: scan roots from @source
    Scan-->>Core: candidates such as flex, p-6, md:grid-cols-3, container
    Core->>Core: drop tokens that are not utilities
    Core->>Core: generate rules and sort them into layers
    Core->>LCSS: optimise and minify
    LCSS-->>CLI: site/assets/app.css
```

Consequences you can observe in the starter project:

- **Prose counts.** `states.html` contains the sentence "Narrow container: stacked layout." The word `container` is also the name of a utility, so the bundle contains a `.container` rule nobody asked for. This costs a few bytes and is harmless, and it shows that the scanner works on text, not on `class` attributes.
- **Dynamic names do not exist.** A template that builds `"bg-status-" + status` never contains the complete string `bg-status-ok`, so the rule is never generated. Map values to complete class names instead, as the inline script in `states.html` does, or safelist them.
- **Files outside the scan roots are invisible.** If a component library in `node_modules` ships its own Tailwind classes, add it with `@source "../node_modules/@acme/ui"`.

The source directives:

```css
/* Default: scan from the current working directory, respecting .gitignore */
@import "tailwindcss";

/* Scan from a different base directory */
@import "tailwindcss" source("../app");

/* No automatic scanning at all; list roots explicitly */
@import "tailwindcss" source(none);
@source "../site";
@source "../node_modules/@acme/ui/dist";

/* Exclude a path from scanning (4.1+) */
@source not "../site/legacy";

/* Always generate these, whether or not they appear in a file (4.1+) */
@source inline("{bg,text}-status-{ok,warn,fail}");
@source inline("{hover:,}underline");

/* Never generate these, even if a file mentions them (4.1+) */
@source not inline("container");
```

### 1.6 Preflight and the Cascade Layers

`@import "tailwindcss"` declares four cascade layers in this order:

```css
@layer theme, base, components, utilities;
```

With native CSS cascade layers, **a rule in a later layer beats a rule in an earlier layer regardless of selector specificity**. That single fact is why a `.p-6` utility overrides `article { padding: 0 }` in the base layer, and why you should put your own element defaults in `@layer base`.

```mermaid
flowchart TB
    T["theme: :root custom properties such as --color-brand-600, --spacing"] --> B["base: Preflight reset plus your @layer base rules"]
    B --> C["components: rules you add with @layer components"]
    C --> U["utilities: every generated class and every @utility"]
    U --> X["Unlayered CSS: beats all layers"]
```

**Preflight** is the reset in the `base` layer. It removes the browser defaults that fight a utility workflow:

| Preflight rule | Effect you notice | What to write instead |
| --- | --- | --- |
| Margins set to 0 on headings, paragraphs, lists, `figure` | `<p>` elements touch each other | `mt-4`, `space-y-4`, or `flex flex-col gap-4` on the parent |
| `h1`-`h6` inherit font size and weight | An `<h1>` looks like body text | `text-3xl font-extrabold` |
| `ul`/`ol` lose bullets and padding | Lists render as plain lines | `list-disc ps-5` |
| `img`, `svg`, `video` become `display: block` and `max-width: 100%` | No stray gap under images; images never overflow | `inline-block` if you need inline images |
| `*, ::before, ::after { border: 0 solid; box-sizing: border-box }` | `border` alone draws a 1px `currentColor` border; widths include padding | Add a colour: `border border-slate-200` |
| Buttons and inputs inherit font and colour, transparent background | Native buttons look unstyled | Style them explicitly |

**Unlayered CSS beats every layer.** If you paste a legacy stylesheet without wrapping it in a layer, its rules override your utilities even when the selector is weaker. Import third-party CSS into a layer instead:

```css
@import "tailwindcss";
@import "./legacy.css" layer(components);
```

Inside the `utilities` layer, every class has the same specificity (one class, `0-1-0`), so source order decides conflicts. Tailwind sorts utilities by property and puts variants after the base utility, which is why `p-4 md:p-8` behaves predictably. Two utilities for the same property on one element (`p-2 p-4`) are a bug: which one wins depends on the order in the generated CSS, not on the order in the `class` attribute. Stage 5 shows `tailwind-merge`, which removes such conflicts when classes are combined from props.

### 1.7 The Theme: Design Tokens as CSS Variables

`@theme` is a special block whose custom properties are design tokens. The variable's **namespace** decides which utilities it feeds:

| Namespace | Example token | Utilities it creates |
| --- | --- | --- |
| `--color-*` | `--color-brand-600` | `bg-brand-600`, `text-…`, `border-…`, `ring-…`, `fill-…`, `stroke-…`, `accent-…`, `shadow-…` |
| `--font-*` | `--font-display` | `font-display` |
| `--text-*` | `--text-hero: 4.5rem` | `text-hero` |
| `--font-weight-*` | `--font-weight-heavy: 850` | `font-heavy` |
| `--tracking-*`, `--leading-*` | `--leading-snug: 1.3` | `tracking-*`, `leading-*` |
| `--spacing` | `--spacing: 0.25rem` | Every spacing and sizing utility (`p-*`, `m-*`, `gap-*`, `w-*`, `h-*`, `size-*`, `inset-*`) |
| `--breakpoint-*` | `--breakpoint-3xl: 120rem` | `3xl:`, `max-3xl:` |
| `--container-*` | `--container-8xl: 96rem` | `max-w-8xl`, `@8xl:` |
| `--radius-*` | `--radius-card: 1.25rem` | `rounded-card` |
| `--shadow-*`, `--inset-shadow-*`, `--drop-shadow-*` | `--shadow-float: 0 12px 32px …` | `shadow-float` |
| `--ease-*`, `--animate-*` | `--animate-fade: fade 200ms ease-out` | `ease-*`, `animate-fade` |

Three operations cover most theming work:

```css
@import "tailwindcss";

@theme {
  /* 1. Replace a whole namespace: drop the default palette first ... */
  --color-*: initial;
  --color-white: #fff;
  --color-black: #000;

  /* 2. Extend: ... then add your own tokens after the reset */
  --color-brand-600: oklch(0.55 0.21 265);
  --color-ink: oklch(0.2 0.02 265);

  /* 3. Override: redefine a default token in another namespace */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}
```

Order matters: `--color-*: initial` clears every colour token declared before it, including your own. Put the reset first.

The namespace reset is how a design system makes off-palette colours impossible: once `--color-*: initial` runs, `bg-red-500` no longer compiles, so a stray class fails silently in the browser and loudly in a test like `tests/build.test.mjs`.

**`@theme` versus `:root`.** Both declare custom properties, but only `@theme` creates utilities. Use `:root` (or a selector such as `[data-theme=midnight]`) for values that change at runtime without needing their own classes. Stage 4 combines the two for dark mode.

**Tokens are real variables at runtime.** Because every token is emitted as a custom property, inline styles, SVG, third-party widgets and `<canvas>` code can read the same values:

```html
<svg viewBox="0 0 10 10" class="size-6"><circle cx="5" cy="5" r="4" fill="var(--color-brand-600)" /></svg>
```

By default v4 only emits theme variables that are used, to keep the output small. Use `@theme static { … }` when you need every token present regardless of use, for example when JavaScript reads them.

### 1.8 The Spacing Scale and Dynamic Values

v4 derives every spacing utility from one variable:

```css
@theme {
  --spacing: 0.25rem; /* the default: 4px at a 16px root font size */
}
```

`p-4` compiles to `padding: calc(var(--spacing) * 4)`. Any number works, including decimals in steps of 0.25: `p-13`, `w-29`, `mt-0.5`, `gap-2.5`. Change `--spacing` to `0.2rem` and the whole interface tightens consistently.

| Class | CSS | Pixels at 16px root |
| --- | --- | --- |
| `p-0.5` | `padding: calc(var(--spacing) * 0.5)` | 2 |
| `p-1` | `padding: var(--spacing)` | 4 |
| `p-4` | `padding: calc(var(--spacing) * 4)` | 16 |
| `p-6` | `padding: calc(var(--spacing) * 6)` | 24 |
| `p-13` | `padding: calc(var(--spacing) * 13)` | 52 |
| `p-px` | `padding: 1px` | 1 |
| `w-1/2` | `width: calc(1 / 2 * 100%)` | 50% of the parent |
| `w-full`, `w-screen`, `w-dvw` | `100%`, `100vw`, `100dvw` | |
| `max-w-sm` | `max-width: var(--container-sm)` | 384 (24rem) |
| `-mt-4` | `margin-top: calc(var(--spacing) * -4)` | -16 |

Spacing is in `rem`, so it scales with the user's browser font-size setting. That is an accessibility feature, not an accident: a user who sets 20px as their default gets proportionally larger padding, not text crammed into boxes sized for 16px.

When you need a value off the scale, use an arbitrary value (`mt-[17px]`, Stage 2.10). When you need it twice, it belongs in `@theme`.

### 1.9 Pitfalls

| Pitfall | Symptom | Fix |
| --- | --- | --- |
| Using v3 directives in v4 | `@tailwind base;` produces nothing; the page is unstyled | Replace the three directives with `@import "tailwindcss";` |
| Installing `tailwindcss` as a PostCSS plugin | Build error: "It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin" | `npm install -D @tailwindcss/postcss` and use it in `postcss.config.mjs` |
| Building a class name from strings | `"text-" + color + "-600"` renders unstyled; no rule in the output | Map to complete names (`{ red: "text-red-600" }`) or `@source inline()` |
| HTML outside the scan roots | Classes in a partial or a package render unstyled | Add `@source "../path"`; check that the path is not in `.gitignore` |
| Scanning too much | Output is far larger than expected; it contains classes from docs or tests | `source(none)` plus explicit `@source` roots, or `@source not` |
| Unlayered legacy CSS | A utility "does nothing": DevTools shows it crossed out by a weaker selector | Import the legacy file with `layer(components)` or `layer(base)` |
| Expecting browser default styles | Headings, lists and paragraph spacing vanish after adding Tailwind | That is Preflight; style elements explicitly or add rules in `@layer base` |
| Bare `border` after upgrading | Borders render in the text colour, often near-black | Add a colour class: `border border-slate-200` |
| Two utilities for one property | `class="p-2 p-4"` gives `p-2` or `p-4` depending on CSS order | Keep one; merge props with `tailwind-merge` (Stage 5) |
| Namespace reset after your own tokens | `--color-*: initial` placed last; `bg-brand-600` stops compiling | Put the reset first in the `@theme` block, then declare your tokens |

### 1.10 Best Practices

- **Start every project with an explicit scan scope**: `source(none)` plus `@source` roots makes bundle contents predictable and keeps docs out of production CSS.
- **Put tokens in `@theme`, not in arbitrary values**: a token is reusable, themeable and discoverable; `[#4f46e5]` is none of those.
- **Keep element defaults in `@layer base`**: they then lose to any utility, which is what you want.
- **Wrap third-party CSS in a layer**: unlayered CSS outranks every utility and causes "Tailwind is broken" bug reports.
- **Use the Prettier plugin `prettier-plugin-tailwindcss`**: it sorts classes in the same order Tailwind emits them, so reviews show real changes instead of reshuffles.
- **Check the output, not just the screen**: a test that asserts on `app.css`, like `tests/build.test.mjs`, catches unscanned files and missing safelists before users do.
- **Commit the lockfile and pin the Tailwind version**: utilities are added in minors, and a silent upgrade can change generated CSS.

### 1.11 Hands-on Exercise

Add a maintenance banner to `site/index.html` below the profile card:

- a rounded box with a 1px border in `status-warn` at 40% opacity and a background in `status-warn` at 10% opacity,
- a small dot on the left in solid `status-warn`, and
- `role="status"` so screen readers announce it.

Run `npm run build`, then search `site/assets/app.css` for `bg-status-warn\/10`. You should find a rule with a `color-mix(in srgb, …)` fallback and an `@supports` block that uses `color-mix(in oklab, var(--color-status-warn) 10%, transparent)`.

Solution: the `#exercise-1` element in [`site/index.html`](site/index.html).

[Back to top ⤴️](#-table-of-contents)

---

## 2. Stage 2: Core Utilities, Layout & Responsive Design

This stage covers the utility families you use on every element (spacing, sizing, type, colour, borders) and the layout systems that arrange elements (Flexbox, Grid, subgrid, positioning), then makes them responsive with mobile-first breakpoints. It assumes Stage 1's mental model of "one class, one rule". Afterwards you can build the application shell, stats grid and aligned card rows in [`site/layout.html`](site/layout.html) without writing custom CSS.

```mermaid
mindmap
  root(("Core utilities"))
    Box model
      n1["p-* m-* gap-*"]
      n2["w-* h-* size-*"]
      n3["min-w-0 max-w-prose"]
    Typography
      n4["text-sm/6"]
      n5["font-* tracking-*"]
      n6["truncate line-clamp-*"]
    Colour
      n7["bg-* text-* border-*"]
      n8["/opacity modifier"]
    Layout
      n9["flex items-* justify-*"]
      n10["grid grid-cols-*"]
      n11["grid-rows-subgrid"]
    Responsive
      n12["sm: md: lg: xl: 2xl:"]
      n13["max-md: md:max-xl:"]
```

### 2.1 The Box Model: Spacing, Sizing and Logical Properties

Spacing utilities follow one pattern: a property prefix, an optional side, then a value on the `--spacing` scale.

| Prefix | Property | Sides |
| --- | --- | --- |
| `p` / `m` | padding / margin | all sides |
| `px` / `mx` | inline (left and right in LTR) | `padding-inline`, `margin-inline` |
| `py` / `my` | block (top and bottom in horizontal writing) | `padding-block`, `margin-block` |
| `pt pr pb pl` | physical sides | top, right, bottom, left |
| `ps pe` / `ms me` | inline-start, inline-end | flip automatically in RTL |
| `pbs pbe` / `mbs mbe` (4.2+) | block-start, block-end | follow the writing mode |
| `gap`, `gap-x`, `gap-y` | gap in flex and grid | between children |

Sizing works the same way: `w-*`, `h-*`, `min-w-*`, `max-w-*`, `min-h-*`, `max-h-*`, and `size-*` for width and height together. `max-w-*` also accepts container tokens (`max-w-sm` … `max-w-7xl`) and `max-w-prose` (about 65 characters, a comfortable reading width).

```html
<!-- A centred content column with comfortable reading width -->
<main class="mx-auto max-w-5xl px-4 py-10">
  <h1 class="text-3xl font-extrabold">Release notes</h1>
  <p class="mt-2 max-w-prose text-slate-600">Short lines are easier to read than lines that span the full page.</p>
</main>

<!-- A 48px avatar: size-12 is shorter than w-12 h-12 -->
<img src="/avatar.png" alt="" class="size-12 rounded-full" />

<!-- Full-height page that tracks the mobile address bar -->
<body class="min-h-dvh">...</body>
```

Three sizing facts prevent most layout bugs:

1. **Preflight sets `box-sizing: border-box`**, so `w-64 p-4` is 16rem wide in total, padding included.
2. **Flex and grid children have `min-width: auto`**, so a long word or URL refuses to shrink and overflows. Add `min-w-0` to the child that should shrink (2.5 shows this).
3. **`h-screen` is `100vh`**, which on mobile includes the area behind the browser toolbar. Use `min-h-dvh` (dynamic viewport height) for full-height layouts and `h-svh` (small viewport) when content must never be covered.

**Prefer `gap` over margins between siblings.** `flex flex-col gap-4` spaces children without touching the children themselves, works with conditional rendering, and never doubles up. `space-y-4` still exists; in v4 it applies margin to every child except the last via `:where(.space-y-4 > :not(:last-child))`, which breaks when children are reordered with `order-*` or rendered in reverse.

### 2.2 Typography

Font-size utilities set a matching line height by default. The slash modifier overrides line height in the same class.

| Class | CSS | Note |
| --- | --- | --- |
| `text-xs` … `text-9xl` | `font-size: var(--text-*)` plus `line-height: var(--text-*--line-height)` | Each step has a paired line height. |
| `text-sm/6` | `font-size: var(--text-sm); line-height: calc(var(--spacing) * 6)` | Line height from the spacing scale. |
| `text-sm/relaxed` | line height `var(--leading-relaxed)` | Named line heights: `tight`, `snug`, `normal`, `relaxed`, `loose`. |
| `font-medium`, `font-semibold`, `font-bold` | `font-weight` 500 / 600 / 700 | |
| `font-sans`, `font-mono`, `font-display` | `font-family: var(--font-*)` | `font-display` is the starter's custom token. |
| `tracking-tight`, `tracking-wider` | `letter-spacing` | Tighten large headings, widen small caps labels. |
| `uppercase`, `tabular-nums` | `text-transform`, `font-variant-numeric` | `tabular-nums` keeps columns of numbers aligned. |
| `truncate` | `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` | One line with an ellipsis. |
| `line-clamp-2` | `-webkit-line-clamp: 2` plus `display: -webkit-box` and `overflow: hidden` | Multi-line truncation. |
| `text-balance`, `text-pretty` | `text-wrap: balance` / `pretty` | Balanced headings, no single-word last lines in paragraphs. |
| `wrap-break-word`, `wrap-anywhere` (4.1+) | `overflow-wrap` | Long URLs and identifiers. |

The stats grid labels in `layout.html` combine several of these:

```html
<dt class="text-xs font-medium tracking-wider text-slate-500 uppercase">P99 latency</dt>
<dd class="mt-1 text-2xl font-bold tabular-nums">14.2 ms</dd>
```

**Fluid type without breakpoints.** `clamp()` in an arbitrary value scales smoothly between a minimum and a maximum:

```html
<h1 class="text-[clamp(1.75rem,1rem+3vw,3.5rem)] leading-tight font-extrabold text-balance">
  Ship design tokens, not hex codes
</h1>
```

Keep a `rem` term inside `clamp()` (here `1rem + 3vw`). A pure `vw` font size ignores the user's browser zoom setting, which fails WCAG's resize-text criterion.

### 2.3 Colours, Opacity Modifiers and `color-mix()`

The default palette has 22+ hues (`slate`, `gray`, `zinc`, `neutral`, `stone`, `red` … `rose`, plus `mauve`, `olive`, `mist` and `taupe` added in 4.2), each with shades `50` to `950`, all defined in OKLCH. Any colour utility accepts any palette entry or `@theme` colour.

| Utility | Property |
| --- | --- |
| `bg-*` | `background-color` |
| `text-*` | `color` |
| `border-*`, `divide-*`, `outline-*`, `ring-*` | border, divider, outline and ring colours |
| `fill-*`, `stroke-*` | SVG paint |
| `accent-*`, `caret-*` | native form control accent, text caret |
| `decoration-*`, `placeholder:text-*` | underline colour, placeholder colour |
| `shadow-*`, `inset-shadow-*`, `drop-shadow-*`, `text-shadow-*` | shadow colours |

The **opacity modifier** replaces v3's `bg-opacity-*` classes. `bg-status-warn/10` compiled in the starter project produces:

```css
.bg-status-warn\/10 {
  background-color: color-mix(in srgb, oklch(0.8 0.16 80) 10%, transparent);
  @supports (color: color-mix(in lab, red, red)) {
    background-color: color-mix(in oklab, var(--color-status-warn) 10%, transparent);
  }
}
```

The first declaration is a fallback with the token value inlined. Browsers that support `color-mix()` in Lab spaces use the second, which still references the variable, so a runtime theme change (Stage 4) also changes the translucent version.

```mermaid
flowchart LR
    A["bg-status-warn/10"] --> B{"Browser supports color-mix in lab?"}
    B -->|"yes"| C["color-mix in oklab with var(--color-status-warn) at 10%"]
    B -->|"no"| D["color-mix in srgb with the inlined oklch value at 10%"]
    C --> E["Follows runtime token changes"]
    D --> F["Fixed at build time"]
```

Other colour forms:

```html
<!-- Arbitrary opacity -->
<div class="bg-black/[0.35]"></div>
<!-- A colour from a CSS variable set at runtime (v4 shorthand with parentheses) -->
<div class="bg-(--team-colour) text-white" style="--team-colour: oklch(0.6 0.2 30)"></div>
<!-- currentColor: icons that follow the text colour -->
<button class="text-brand-600 hover:text-brand-700"><svg class="size-4 fill-current">...</svg> Save</button>
```

Contrast is your job, not Tailwind's. As a rule of thumb, `-600` or darker on white and `-300` or lighter on `slate-900` pass WCAG AA for body text in most hues; check yellows and greens with a contrast tool, because their perceived lightness is high.

### 2.4 Borders, Radius, Shadows and Rings

| Utility | CSS | Layout impact |
| --- | --- | --- |
| `border`, `border-2`, `border-t` | `border-width` (style is `solid` via Preflight) | Adds to the element's size (inside it, with `border-box`) |
| `border-slate-200` | `border-color` | None |
| `rounded-lg`, `rounded-full`, `rounded-t-xl` | `border-radius: var(--radius-*)` | None |
| `shadow-xs` … `shadow-2xl` | `box-shadow` | None |
| `ring-2 ring-brand-500` | an extra `box-shadow` layer with a spread | None: never shifts neighbours |
| `ring-offset-2 ring-offset-white` | a solid gap between element and ring | None |
| `outline-2 outline-offset-2` | `outline` | None |
| `divide-y divide-slate-200` | borders between children | Adds to children |

Choose by intent. A **border** is part of the element's shape. A **ring** is decoration that must not move anything, such as a selected state or a "recommended" highlight (the Team plan in `layout.html` uses `ring-2 ring-brand-500`). An **outline** is for focus indicators, because outlines survive forced-colours mode while box shadows do not.

```html
<!-- Focus indicator that works in Windows High Contrast -->
<button class="rounded-lg bg-brand-600 px-4 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500">
  Save
</button>

<!-- A list with dividers instead of per-item borders -->
<ul class="divide-y divide-slate-200 rounded-xl border border-slate-200">
  <li class="p-4">auth-service</li>
  <li class="p-4">payment-gateway</li>
  <li class="p-4">search-indexer</li>
</ul>
```

v4 changed defaults here: bare `ring` is now 1px `currentColor` (v3: 3px blue), the shadow and radius scales moved down one name (`shadow-sm` in v3 is `shadow-xs` in v4), and `outline-none` really removes the outline. Use `outline-hidden` when you mean "invisible normally, visible in forced-colours mode".

### 2.5 Flexbox

Flexbox lays children out along one axis. Most components are a flex row or column with alignment and a gap.

```mermaid
flowchart LR
    subgraph row["flex (flex-row): main axis is horizontal"]
        direction LR
        a1["item"] --- a2["item"] --- a3["item"]
    end
    J["justify-*: distributes along the main axis"] --> row
    I["items-*: aligns on the cross axis"] --> row
    G["gap-*: space between items"] --> row
```

| Need | Classes |
| --- | --- |
| Row, vertically centred, spaced | `flex items-center gap-3` |
| Push the last item to the end | `flex items-center justify-between`, or `ms-auto` on the last item |
| Stack on mobile, row from `sm` | `flex flex-col gap-4 sm:flex-row sm:items-center` |
| Fixed sidebar, fluid content | sidebar `w-48 shrink-0`, content `min-w-0 flex-1` |
| Wrap tags onto new lines | `flex flex-wrap gap-2` |
| Centre one thing | `flex items-center justify-center` or `grid place-items-center` |

The media object from the Stage 2 exercise shows the `min-w-0` rule in action:

```html
<div class="surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
  <div class="aspect-video w-full shrink-0 rounded-xl bg-linear-to-br from-brand-500 to-brand-700 sm:w-48"></div>
  <div class="min-w-0">
    <h3 class="truncate font-semibold">Release notes for the build pipeline with a very long title that truncates</h3>
    <p class="mt-1 line-clamp-2 text-sm text-slate-600">...</p>
  </div>
</div>
```

| Class | Role | What happens at runtime |
| :--- | :--- | :--- |
| `flex flex-col` | Base layout | Phones get a vertical stack. |
| `sm:flex-row sm:items-center` | Responsive override | From 40rem the image sits beside the text, centred vertically. |
| `shrink-0 sm:w-48` | Image column | Fixed 12rem width that never compresses. |
| `min-w-0` | Text column | Lets the column be narrower than its longest word, so `truncate` can work. Without it, the title pushes the card wider than the screen. |
| `truncate`, `line-clamp-2` | Text overflow | One-line title with an ellipsis, two-line description. |

### 2.6 Responsive Design: Mobile-First Breakpoints

Unprefixed utilities apply at every width. A breakpoint prefix applies **at that width and wider**. Write the phone layout first, then add overrides for larger screens.

| Prefix | Token | Min width | Typical device |
| --- | --- | --- | --- |
| (none) | | 0 | All, phones first |
| `sm:` | `--breakpoint-sm` | 40rem (640px) | Large phones in landscape |
| `md:` | `--breakpoint-md` | 48rem (768px) | Tablets |
| `lg:` | `--breakpoint-lg` | 64rem (1024px) | Laptops |
| `xl:` | `--breakpoint-xl` | 80rem (1280px) | Desktops |
| `2xl:` | `--breakpoint-2xl` | 96rem (1536px) | Large desktops |
| `3xl:` | `--breakpoint-3xl` (starter only) | 120rem (1920px) | Defined in `src/app.css` |

```mermaid
flowchart LR
    BASE["unprefixed: 0 and up"] --> SM["sm: 40rem and up"]
    SM --> MD["md: 48rem and up"]
    MD --> LG["lg: 64rem and up"]
    LG --> XL["xl: 80rem and up"]
    XL --> XXL["2xl: 96rem and up"]
```

The stats grid in `layout.html`:

```html
<dl class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
  <div class="surface p-5">...</div>
  <div class="surface p-5">...</div>
  <div class="surface p-5">...</div>
  <div class="surface p-5">...</div>
</dl>
```

The build emits the overrides inside range media queries, in breakpoint order, so a wider breakpoint always wins over a narrower one:

```css
@media (width >= 40rem) {
  .sm\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (width >= 80rem) {
  .xl\:grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
```

(With `--minify`, Lightning CSS rewrites `width >= 40rem` as `min-width: 40rem` for older parsers. The behaviour is identical.)

**Targeting a range.** `max-*` variants apply below a breakpoint, and you can stack them with a min variant:

```html
<!-- Only below md -->
<nav class="max-md:hidden">...</nav>
<!-- Only from md up to (not including) xl -->
<aside class="hidden md:max-xl:block">Tablet and laptop only</aside>
<!-- One-off breakpoints without adding a token -->
<div class="grid min-[900px]:grid-cols-3 max-[1400px]:gap-4"></div>
```

**Breakpoints are not device detection.** `md:` means "the viewport is at least 48rem", which includes a narrow desktop window. When a component's layout depends on the space it is given rather than on the viewport, use a container query (Stage 3.7).

### 2.7 CSS Grid and Application Shells

Grid lays children out in two dimensions. `grid-cols-N` creates N equal columns (`repeat(N, minmax(0, 1fr))`); arbitrary values describe any track list, with underscores standing in for spaces.

The application shell in `layout.html` is one grid that reorganises itself at `lg`:

```html
<div class="grid min-h-dvh grid-rows-[auto_1fr_auto] lg:grid-cols-[16rem_1fr] lg:grid-rows-[auto_1fr]">
  <header class="... lg:col-span-2">...</header>
  <nav class="order-last ... lg:order-none lg:border-r">...</nav>
  <main class="...">...</main>
</div>
```

```mermaid
flowchart TB
    subgraph phone["Below lg: one column, three rows"]
        direction TB
        p1["header (auto)"] --> p2["main (1fr)"] --> p3["nav, moved last with order-last (auto)"]
    end
    subgraph desktop["lg and up: two columns, two rows"]
        direction LR
        d1["header spans both columns"]
        d2["nav: 16rem column"]
        d3["main: 1fr column"]
    end
```

| Class | Role |
| :--- | :--- |
| `grid-rows-[auto_1fr_auto]` | Header and footer-nav take their natural height; `main` takes the rest. |
| `min-h-dvh` | The grid is at least the visible viewport height, so `1fr` has space to fill. |
| `lg:grid-cols-[16rem_1fr]` | A fixed sidebar track and a fluid content track. |
| `lg:col-span-2` | The header spans both columns. |
| `order-last lg:order-none` | On phones the navigation becomes a bottom bar; from `lg` it returns to source order as the sidebar. |

Visual order and DOM order should agree for keyboard and screen-reader users. Moving the nav to the bottom on phones is acceptable here because it is a secondary navigation; never reorder content in a way that makes the tab order jump around the screen.

**Responsive grids without breakpoints.** `auto-fit` with `minmax()` creates as many columns as fit:

```html
<ul class="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-4">
  <li class="surface p-4">Card</li>
  <li class="surface p-4">Card</li>
  <li class="surface p-4">Card</li>
</ul>
```

| Need | Classes |
| --- | --- |
| 12-column layout | `grid grid-cols-12 gap-6`, children `col-span-12 md:col-span-8` |
| Item spanning all columns | `col-span-full` |
| Explicit placement | `col-start-2 col-end-4`, `row-start-1` |
| Dense packing for masonry-like galleries | `grid-flow-row-dense` |
| Centre content in a cell | `place-items-center`, `place-self-end` |

### 2.8 Subgrid and Aspect Ratio

Cards in a row often have content of different lengths. With independent grids, each card's button sits at a different height. `grid-rows-subgrid` makes each card adopt its parent's row tracks, so titles, descriptions and buttons line up across cards.

```html
<div class="mt-4 grid gap-4 md:grid-cols-3 md:grid-rows-[auto_1fr_auto]">
  <article class="surface row-span-3 grid grid-rows-subgrid gap-3 p-5">
    <h3 class="font-semibold">Hobby</h3>
    <p class="text-sm text-slate-600">One project.</p>
    <a href="#" class="rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white">Start free</a>
  </article>
  <article class="surface row-span-3 grid grid-rows-subgrid gap-3 p-5 ring-2 ring-brand-500">
    <h3 class="font-semibold">Team</h3>
    <p class="text-sm text-slate-600">Unlimited projects, shared design tokens, review apps for every pull request and priority builds.</p>
    <a href="#" class="rounded-lg bg-brand-600 px-4 py-2 text-center text-sm font-medium text-white">Choose Team</a>
  </article>
  <!-- third card -->
</div>
```

| Class | Role | What happens at runtime |
| :--- | :--- | :--- |
| `md:grid-rows-[auto_1fr_auto]` on the parent | Defines three shared rows | Title row, stretchy description row, button row. |
| `row-span-3` on each card | Occupies all three rows | The card's own box covers the three tracks. |
| `grid grid-rows-subgrid` on each card | Reuses the parent's tracks | The longest description sets the middle row height for all cards; every button lands on the same line. |

Without subgrid the usual workaround is `flex flex-col` with `mt-auto` on the button. That aligns buttons but not titles or descriptions of different lengths.

**Aspect ratio** reserves space before media loads, which prevents layout shift (CLS):

```html
<img src="/hero.avif" alt="Dashboard screenshot" class="aspect-video w-full rounded-xl object-cover" />
<iframe src="https://example.com/embed" title="Demo video" class="aspect-video w-full"></iframe>
<div class="aspect-square w-24 rounded-lg bg-brand-500"></div>
<div class="aspect-[4/5]"></div>
```

`aspect-video` is `16 / 9`, `aspect-square` is `1 / 1`, and fractions such as `aspect-4/3` work without brackets in v4. Pair `object-cover` with an aspect ratio to crop images to the box instead of distorting them. For `<img>`, also set `width` and `height` attributes so the browser knows the ratio before CSS loads.

### 2.9 Positioning, Stacking and Overflow

| Need | Classes |
| --- | --- |
| Badge pinned to a card corner | parent `relative`, badge `absolute top-3 left-3` |
| Overlay covering the parent | `absolute inset-0` |
| Sticky header | `sticky top-0 z-40` (no `overflow-hidden` on any ancestor) |
| Full-screen modal | `fixed inset-0 z-50` |
| Centre an absolutely positioned element | `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2` |
| New stacking context without z-index | `isolate` |
| Horizontal scroll for wide tables | wrapper `overflow-x-auto` |
| Clip rounded corners of children | `overflow-hidden rounded-xl` |

```html
<div class="relative isolate overflow-hidden rounded-2xl bg-slate-900 p-8 text-white">
  <!-- Decorative glow behind the content: -z-10 stays inside this card because of isolate -->
  <div aria-hidden="true" class="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-brand-500/40 blur-3xl"></div>
  <span class="absolute top-3 left-3 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold">New</span>
  <h2 class="mt-6 text-2xl font-bold">Edge caching</h2>
</div>
```

`isolate` matters here. A negative `z-index` normally sends an element behind its nearest stacking context, which could be the page background. `isolate` (`isolation: isolate`) makes the card its own stacking context, so the glow sits behind the card's content but in front of the card's background.

`sticky` fails silently when any ancestor has `overflow: hidden`, `overflow: auto` or `overflow: clip` on the axis you scroll, because the sticky element then sticks inside that ancestor instead of the viewport.

### 2.10 Arbitrary Values, Arbitrary Properties and CSS Variables

Square brackets let a utility take any value. Parentheses are v4's shorthand for a CSS variable.

| Form | Example | Generated CSS |
| --- | --- | --- |
| Arbitrary value | `mt-[17px]` | `margin-top: 17px` |
| Spaces as underscores | `grid-cols-[16rem_1fr]` | `grid-template-columns: 16rem 1fr` |
| `calc()` | `w-[calc(100%-2rem)]` | `width: calc(100% - 2rem)` |
| CSS variable shorthand | `w-(--sidebar)` | `width: var(--sidebar)` |
| Variable with a type hint | `text-(length:--size)` | `font-size: var(--size)` (not `color`) |
| Arbitrary property | `[mask-type:luminance]` | `mask-type: luminance` |
| Arbitrary variant | `[&>li]:py-2` | `.…>li { padding-block: … }` |

Type hints resolve ambiguity. `text-` can mean colour or size; `text-(--size)` is treated as a colour unless you write `text-(length:--size)`. The hints are `length`, `color`, `number`, `percentage`, `url`, `image`, `position`, `family-name` and a few others.

A v3 habit breaks here: `bg-[--brand]` was shorthand for `var(--brand)` in v3. In v4 it compiles to `background-color: --brand`, which is invalid and ignored. Use `bg-(--brand)` or `bg-[var(--brand)]`.

**When to promote an arbitrary value.** One-off alignment fixes (`top-[3px]` to align an icon with text) are fine. A value that appears twice is a token: add it to `@theme`, give it a name, and the scanner, autocomplete and your designers all know about it.

```css
@theme {
  --spacing-nav: 4.5rem;    /* h-nav, pt-nav, scroll-mt-nav */
  --container-reading: 42rem; /* max-w-reading */
}
```

### 2.11 Pitfalls

| Pitfall | Symptom | Fix |
| --- | --- | --- |
| Missing `min-w-0` on a flex or grid child | Long titles or URLs push the layout wider than the screen; `truncate` does nothing | Add `min-w-0` (or `overflow-hidden`) to the shrinking child |
| Desktop-first thinking | `hidden sm:block` works, but `block sm:hidden` is used to "hide on desktop" and breaks at `md` | Write the phone layout unprefixed and override upward; use `max-*` variants for "below" |
| `h-screen` on mobile | Bottom buttons hide behind the browser toolbar | `min-h-dvh` or `h-svh` |
| `bg-[--var]` from v3 | Colour does not apply; DevTools shows `background-color: --brand` as invalid | `bg-(--brand)` |
| Spaces inside brackets | `grid-cols-[1fr 2fr]` is two broken classes | Use underscores: `grid-cols-[1fr_2fr]` |
| `sticky` inside `overflow-hidden` | Header scrolls away with the content | Remove the overflow from ancestors, or make the scroll container the sticky context on purpose |
| Negative `z-index` escaping a card | Decoration disappears behind the page background | `isolate` on the card |
| Images without reserved space | Content jumps when images load; poor CLS score | `aspect-*` plus `w-full object-cover`, and `width`/`height` attributes |
| `space-y-*` with reordered children | Odd gaps after using `order-*` or `flex-col-reverse` | Use `flex flex-col gap-*` |
| Pure `vw` font sizes | Text ignores browser zoom; fails WCAG 1.4.4 | `clamp()` with a `rem` term |

### 2.12 Best Practices

- **Write mobile first**: unprefixed classes for the smallest screen, then `sm:`, `md:` overrides, because that is the order the CSS is emitted in.
- **Use `gap` for spacing between siblings**: it lives on the parent, so child components stay layout-agnostic.
- **Use grid for two-dimensional layouts and subgrid for aligned card rows**: flex with `mt-auto` only aligns one thing.
- **Prefer logical properties (`ps-*`, `ms-*`, `inset-s-*`) in products that ship RTL locales**: they flip automatically.
- **Reserve space for media with `aspect-*`**: layout shift is a measurable Core Web Vitals regression.
- **Promote repeated arbitrary values to `@theme` tokens**: two copies of `[17px]` will drift apart.
- **Keep DOM order and visual order aligned**: keyboard and screen-reader users follow the DOM.

### 2.13 Hands-on Exercise

Build a media object in `site/layout.html`:

- On phones, a 16:9 gradient image placeholder stacks above a title and a description.
- From `sm`, the image sits on the left at a fixed 12rem width and the text is vertically centred beside it.
- The title stays on one line with an ellipsis; the description is clamped to two lines.
- The card never overflows the viewport at 320px width, even with a very long title.

Check it by resizing the browser from 320px to 1280px. In DevTools, remove `min-w-0` and watch the card overflow.

Solution: the `#exercise-2` element in [`site/layout.html`](site/layout.html).

[Back to top ⤴️](#-table-of-contents)

---

## 3. Stage 3: Variants, States & Container Queries

Variants are the prefixes that make a utility conditional: on hover, when a sibling is checked, inside a dark theme, when the parent container is wide enough. This stage explains how a variant becomes a selector or an at-rule, then covers every family you need for interactive components without JavaScript styling logic. It builds on Stages 1-2. Afterwards you can build the floating label, plan picker, disclosure panel, container-aware card and toggle switch in [`site/states.html`](site/states.html).

```mermaid
flowchart LR
    A["dark:md:hover:bg-brand-700"] --> B["Split on ':' into variants and utility"]
    B --> C["Utility: bg-brand-700 becomes background-color: var(--color-brand-700)"]
    B --> D["Variants applied left to right"]
    D --> E["dark: @media (prefers-color-scheme: dark)"]
    E --> F["md: @media (width >= 48rem)"]
    F --> G["hover: @media (hover: hover) and :hover"]
    C --> H["Nested rule in the utilities layer"]
    G --> H
```

### 3.1 How Variants Work: Prefixes, Stacking and Order

A variant either adds something to the selector (`:hover`, `[aria-expanded=true]`, `:has(:checked)`) or wraps the rule in an at-rule (`@media`, `@container`, `@supports`, `@starting-style`). Stacked variants nest. This class from `states.html`:

```html
<label class="... dark:has-checked:bg-slate-800">
```

compiles to:

```css
@media (prefers-color-scheme: dark) {
  .dark\:has-checked\:bg-slate-800:has(:checked) {
    background-color: var(--color-slate-800);
  }
}
```

Rules worth memorising:

- **Order is left to right in v4.** `dark:md:hover:` reads "in dark mode, at md and up, on hover". Order rarely changes the result for media-style variants, but it matters for variants that change *which element* is selected: `*:hover:underline` (children, on hover of each child) is not the same as `hover:*:underline` (all children, when the parent is hovered).
- **Variants raise specificity only through the selector they add.** `hover:bg-x` has specificity `0-2-0` (class plus pseudo-class), so it beats the plain `bg-x` at `0-1-0` regardless of order. Media-query variants add no specificity; they win because Tailwind emits them later.
- **`!` goes at the end** in v4: `bg-red-500!` emits `background-color: var(--color-red-500) !important`. Treat it as a last resort for fighting third-party CSS.

| Variant family | Examples | Compiles to |
| --- | --- | --- |
| Pseudo-class | `hover:`, `focus-visible:`, `disabled:`, `first:`, `odd:` | `:hover`, `:focus-visible`, … |
| Pseudo-element | `before:`, `after:`, `placeholder:`, `file:`, `marker:` | `::before`, `::placeholder`, … |
| Relational | `group-*:`, `peer-*:`, `has-*:`, `in-*:`, `not-*:` | `:where(.group):hover *`, `:has(…)`, `:not(…)` |
| Attribute | `aria-*:`, `data-*:`, `open:`, `inert:`, `rtl:` | `[aria-expanded=true]`, `[data-state=open]`, `[open]` |
| Media and feature | `md:`, `dark:`, `motion-reduce:`, `print:`, `pointer-coarse:`, `supports-[…]:` | `@media`, `@supports` |
| Container | `@md:`, `@max-sm:`, `@min-[400px]:` | `@container` |
| Child and descendant | `*:`, `**:` | `:is(& > *)`, `:is(& *)` |

### 3.2 Interactive Pseudo-Classes: hover, focus, focus-visible, active, disabled

```html
<button type="button"
  class="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white
         hover:bg-brand-700 active:scale-[0.98]
         focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500
         disabled:cursor-not-allowed disabled:opacity-50">
  Deploy
</button>
```

| Variant | When it matches | Use it for |
| --- | --- | --- |
| `hover:` | Pointer over the element, **only on devices that can hover** | Affordances that are a bonus, never the only way to reveal something |
| `focus:` | Element has focus by any means, including mouse click | Text inputs (users expect a focus ring while typing) |
| `focus-visible:` | Browser decides a visible indicator is needed: keyboard navigation, and text inputs | Buttons, links, custom controls |
| `focus-within:` | Element or any descendant has focus | Highlighting a whole field group |
| `active:` | While being pressed | Press feedback |
| `disabled:`, `enabled:` | Form control disabled state | Dimming controls |
| `user-invalid:`, `user-valid:` (4.1+) | Invalid or valid **after the user interacted** | Error styling that does not shout at an untouched form |
| `invalid:`, `required:`, `checked:`, `indeterminate:` | Form states | Native control styling |
| `first:`, `last:`, `odd:`, `even:`, `nth-3:`, `only:` | Structural position | Table striping, removing the last divider |

**Hover is gated in v4.** The starter's build shows every hover rule inside one block:

```css
@media (hover: hover) {
  .hover\:bg-brand-700:hover {
    background-color: var(--color-brand-700);
  }
}
```

On phones a tap no longer leaves a "stuck" hover style behind, which was a common v3 complaint. The trade-off: anything revealed only on hover is unreachable on touch screens. Pair `group-hover:` reveals with `group-focus-within:` or keep the content visible on `pointer-coarse:`.

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Hovered: pointer enters, hover-capable device only
    Hovered --> Idle: pointer leaves
    Idle --> FocusVisible: Tab key
    Hovered --> Active: mouse down
    Active --> Hovered: mouse up
    FocusVisible --> Active: Space or Enter
    Active --> FocusVisible: key up
    FocusVisible --> Idle: Tab away
```

### 3.3 Parent State with `group`

Mark an ancestor with `group`, then style any descendant with `group-<variant>:`. The DOCS-01 card in `states.html` moves its arrow when the whole link is hovered or keyboard-focused:

```html
<a href="#group-title" class="group mt-4 block max-w-md surface p-6 transition hover:border-brand-500 focus-visible:border-brand-500">
  <div class="flex items-center justify-between">
    <span class="font-mono text-xs text-brand-600">DOCS-01</span>
    <svg aria-hidden="true" class="size-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-brand-600 group-focus-visible:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </div>
  <h3 class="mt-3 text-lg font-semibold group-hover:text-brand-700">API authentication</h3>
  <p class="mt-1 text-sm text-slate-600">Issue, rotate and revoke access tokens.</p>
</a>
```

Generated selector:

```css
.group-hover\:translate-x-1:is(:where(.group):hover *) { ... }
```

`:where()` keeps the `.group` part at zero specificity, so a `group-hover:` utility weighs the same as any other utility with one pseudo-class.

**Named groups** solve nesting. In a list of cards inside a hoverable panel, `group-hover:` matches *any* hovered ancestor with `group`. Give each a name:

```html
<ul class="group/list rounded-xl border border-slate-200 p-2">
  <li class="group/item flex items-center justify-between rounded-lg p-3 hover:bg-slate-100">
    <span>auth-service</span>
    <!-- visible only when this row is hovered, not when the list is -->
    <button type="button" class="invisible group-hover/item:visible group-focus-within/item:visible">Restart</button>
  </li>
</ul>
```

Any variant composes with `group`: `group-focus-within:`, `group-aria-expanded:`, `group-data-[state=open]:`, `group-has-checked:`, `group-[.is-published]:` (arbitrary).

### 3.4 Sibling State with `peer`

`peer` works like `group`, but for **later siblings**. CSS has no previous-sibling selector, so the element marked `peer` must come before the element that reacts. The floating label in `states.html`:

```html
<div class="relative mt-4 max-w-sm">
  <input type="email" id="email" placeholder=" " required
    class="peer block w-full rounded-lg border border-slate-300 bg-white px-4 pt-6 pb-2 text-sm
           focus:border-brand-500 focus:outline-hidden user-invalid:border-status-fail" />
  <label for="email"
    class="pointer-events-none absolute top-4 left-4 origin-left -translate-y-3 scale-75 text-sm text-slate-500 transition
           peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100
           peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-brand-600">
    Work email
  </label>
  <p class="mt-1 hidden text-xs text-status-fail peer-user-invalid:block">Enter a valid email address.</p>
</div>
```

| Class | Role | What happens at runtime |
| :--- | :--- | :--- |
| `placeholder=" "` | A placeholder of one space | `:placeholder-shown` matches only while the field is empty, which is what the label needs to know. |
| `peer` on the input | Marks the reference sibling | Label and error message come after it in the DOM. |
| `-translate-y-3 scale-75` | Default label position | Small and raised, for a filled field. |
| `peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100` | Empty-field state | The label sits inside the field like a placeholder. |
| `peer-focus:-translate-y-3 peer-focus:scale-75` | Focused state | Raises the label as soon as the user focuses, even if empty. Emitted after the placeholder rule, so it wins. |
| `peer-user-invalid:block` | Error message | Appears only after the user has interacted and left an invalid value, not on page load. |
| `pointer-events-none` | Label passthrough | Clicks on the label area reach the input underneath. |
| `focus:outline-hidden` | Hides the outline normally | The border colour shows focus instead; forced-colours mode still gets an outline. |

Using `peer-invalid:` instead of `peer-user-invalid:` shows the error before the user has typed anything, because an empty `required` field is invalid from the start. That was a common v3 complaint; `user-invalid` arrived in 4.1.

Named peers (`peer/email`, `peer-invalid/email:`) let one element react to a specific earlier sibling when several peers exist in the same parent.

### 3.5 Parent Selectors: `has-*`, `not-*` and `in-*`

`has-*` styles an element based on what it contains, using the native `:has()` selector. The plan picker in `states.html` highlights the label that wraps the checked radio, with no JavaScript:

```html
<fieldset class="mt-4 grid gap-3 sm:grid-cols-3">
  <legend class="sr-only">Plan</legend>
  <label class="surface flex cursor-pointer items-center gap-3 p-4
                has-checked:border-brand-500 has-checked:bg-brand-50
                has-focus-visible:ring-2 has-focus-visible:ring-brand-500">
    <input type="radio" name="plan" value="hobby" class="accent-brand-600" checked />
    <span class="text-sm font-medium">Hobby</span>
  </label>
  <!-- two more labels -->
</fieldset>
```

```css
.has-checked\:bg-brand-50:has(:checked) {
  background-color: var(--color-brand-50);
}
```

`has-focus-visible:` gives the whole card a keyboard focus ring even though focus is on the small radio inside.

```mermaid
flowchart TB
    L["label: has-checked:bg-brand-50"] -->|"contains"| R["input type=radio, checked"]
    R -->|":has(:checked) matches"| S["label background changes"]
    G["div.group"] -->|"contains"| L2["label"]
    L2 -->|"contains checked input"| T["group-has-checked: styles any descendant of the group"]
```

Related variants:

| Variant | Meaning | Example |
| --- | --- | --- |
| `has-[img]:` | Contains an element matching the selector | `has-[img]:p-0` removes padding from cards that contain an image |
| `group-has-checked:` | The `group` ancestor contains a checked input | Styling a summary line elsewhere in the card |
| `peer-has-*:` | A previous sibling contains something | Rare, but available |
| `not-first:` | Element does not match `:first-child` | `not-first:border-t` for dividers |
| `not-has-[img]:` | Does not contain an image | Fallback padding |
| `in-focus:` | Some ancestor matches `:focus` (no `group` class needed) | `in-focus:opacity-100` on an icon inside any focused wrapper |

`:has()` is supported in every browser the v4 floor covers. It can be expensive when the subject is high in the tree (`html:has(...)` re-evaluates on many DOM changes), so keep `has-*` on components, not on `body`.

### 3.6 Attribute Variants: `aria-*`, `data-*`, `open` and `inert`

When JavaScript owns state, let it change **one attribute** and let CSS do the styling. The disclosure panel in `states.html`:

```html
<button type="button" id="faq-toggle" aria-expanded="false" aria-controls="faq-panel"
  class="group flex w-full items-center justify-between p-4 text-left text-sm font-semibold">
  Why does a dynamic class name not work?
  <svg aria-hidden="true" class="size-4 transition-transform group-aria-expanded:rotate-180 motion-reduce:transition-none" ...>...</svg>
</button>
<div id="faq-panel" data-state="closed" class="px-4 pb-4 text-sm text-slate-600 data-[state=closed]:hidden">
  The scanner reads files as text. ...
</div>

<script>
  const toggle = document.getElementById("faq-toggle");
  const panel = document.getElementById("faq-panel");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    panel.dataset.state = open ? "closed" : "open";
  });
</script>
```

| Variant | Generated selector | Notes |
| --- | --- | --- |
| `aria-expanded:` | `[aria-expanded="true"]` | Boolean ARIA attributes: `aria-checked`, `aria-disabled`, `aria-pressed`, `aria-selected`, … |
| `group-aria-expanded:` | `:is(:where(.group)[aria-expanded=true] *)` | The chevron rotates when the button is expanded. |
| `aria-[sort=ascending]:` | `[aria-sort="ascending"]` | Non-boolean ARIA values. |
| `data-active:` | `[data-active]` | Presence check for boolean data attributes. |
| `data-[state=closed]:` | `[data-state=closed]` | Value check; the convention used by Radix, Headless UI and many component libraries. |
| `open:` | `:is([open], :popover-open, :open)` | `<details>`, `<dialog>` and popovers. |
| `inert:` | `:is([inert], [inert] *)` | Dims content made non-interactive while a modal is open. |
| `rtl:`, `ltr:` | `:where(:dir(rtl), [dir=rtl], [dir=rtl] *)` | Direction-specific tweaks when logical properties are not enough. |

Styling off `aria-*` has a second benefit: the accessible state and the visual state cannot drift apart, because they are the same attribute.

**Dynamic class names, safely.** The deploy-status badge needs a colour chosen from data. The script maps each status to a complete class name, so the scanner can read all three in the file, and `@source inline()` in `src/app.css` guarantees them even if the map moves into a JSON file the scanner does not read:

```html
<span id="status-badge" class="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white">unknown</span>
<script>
  const STATUS_CLASSES = { ok: "bg-status-ok", warn: "bg-status-warn", fail: "bg-status-fail" };
  const badge = document.getElementById("status-badge");
  const status = "ok";
  badge.textContent = status;
  badge.classList.add(STATUS_CLASSES[status]);
</script>
```

### 3.7 Container Queries

A media query asks how wide the **viewport** is. A container query asks how wide the **component's container** is. A card in a 18rem sidebar and the same card in the main column should lay out differently even though the viewport is the same.

```html
<div class="mt-4 grid gap-4 lg:grid-cols-[18rem_1fr]">
  <div class="@container">
    <article class="surface flex flex-col gap-3 p-4 @md:flex-row @md:items-center">
      <div class="aspect-square w-full rounded-lg bg-brand-500 @md:w-24"></div>
      <p class="text-sm">Narrow container: stacked layout.</p>
    </article>
  </div>
  <div class="@container">
    <article class="surface flex flex-col gap-3 p-4 @md:flex-row @md:items-center">
      <div class="aspect-square w-full rounded-lg bg-brand-500 @md:w-24"></div>
      <p class="text-sm">Wide container: row layout, decided by the container width, not the viewport.</p>
    </article>
  </div>
</div>
```

```css
.\@container { container-type: inline-size; }

@container (width >= 28rem) {
  .\@md\:flex-row { flex-direction: row; }
}
```

At `lg` the left track is 18rem, below the 28rem `@md` threshold, so its card stays stacked while the right card switches to a row.

```mermaid
flowchart TB
    V["Viewport: 1280px, so md: and lg: are both true"] --> L["Left @container: 18rem wide"]
    V --> R["Right @container: about 50rem wide"]
    L --> LC["@md: is false, card stays stacked"]
    R --> RC["@md: is true, card becomes a row"]
```

| Container variant | Threshold | | Container variant | Threshold |
| --- | --- | --- | --- | --- |
| `@3xs:` | 16rem | | `@xl:` | 36rem |
| `@2xs:` | 18rem | | `@2xl:` | 42rem |
| `@xs:` | 20rem | | `@3xl:` | 48rem |
| `@sm:` | 24rem | | `@4xl:` | 56rem |
| `@md:` | 28rem | | `@5xl:` | 64rem |
| `@lg:` | 32rem | | `@6xl:`, `@7xl:` | 72rem, 80rem |

More forms:

```html
<!-- Below a container size -->
<div class="@container"><p class="@max-sm:text-xs">...</p></div>
<!-- One-off threshold -->
<div class="@container"><div class="@min-[400px]:grid-cols-2 grid">...</div></div>
<!-- Named containers: target an outer container from deep inside nested ones -->
<aside class="@container/sidebar">
  <div class="@container">
    <nav class="flex-col @md/sidebar:flex-row flex">...</nav>
  </div>
</aside>
<!-- Size containment on both axes, for height queries (4.3+) -->
<div class="@container-size h-64">...</div>
```

| Question | Media query (`md:`) | Container query (`@md:`) |
| --- | --- | --- |
| What is measured? | The viewport | The nearest ancestor with `@container` |
| Needs setup? | No | Yes, an ancestor with `@container` |
| Good for | Page-level layout: shells, navigation, global spacing | Reusable components placed in different contexts |
| Gotcha | Wrong answer for components in sidebars or modals | `container-type: inline-size` stops the container sizing itself from its content's width; give it a width from its parent |

Container query units work in arbitrary values too: `text-[clamp(1rem,4cqi,1.5rem)]` scales type with the container's inline size.

### 3.8 Pseudo-Elements: `before`, `after`, `placeholder`, `file`, `marker`, `selection`

Pseudo-element variants style parts of an element that do not exist in the DOM. The Stage 3 exercise solution, a toggle switch, draws its knob with `after:`:

```html
<label class="mt-4 inline-flex cursor-pointer items-center gap-3">
  <input type="checkbox" class="peer sr-only" />
  <span class="relative h-6 w-11 rounded-full bg-slate-300 transition-colors
               peer-checked:bg-brand-600
               peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 peer-focus-visible:ring-offset-2
               after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white
               after:transition-transform after:content-['']
               peer-checked:after:translate-x-5"></span>
  <span class="text-sm font-medium">Email alerts</span>
</label>
```

| Class | Role |
| :--- | :--- |
| `peer sr-only` on the checkbox | The real control stays in the DOM, focusable and announced by screen readers, but visually hidden. |
| `after:content-['']` | A pseudo-element only renders with a `content` value. Tailwind adds `content: var(--tw-content)` automatically to every `before:`/`after:` utility, so this class is only needed when no other `after:` utility sets content. It is kept here for clarity. |
| `after:absolute after:size-5 after:rounded-full after:bg-white` | The knob. |
| `peer-checked:after:translate-x-5` | Stacked variants: when the peer is checked, move this element's `::after` 1.25rem right. |
| `peer-focus-visible:ring-2` | Keyboard users see focus on the track, because the real checkbox is invisible. |

Other pseudo-element variants:

```html
<input class="placeholder:text-slate-400 placeholder:italic" placeholder="Search services" />
<input type="file" class="file:me-4 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-brand-700" />
<ul class="list-disc ps-5 marker:text-brand-600"><li>Utility first</li></ul>
<article class="selection:bg-brand-600 selection:text-white">...</article>
<p class="first-letter:float-left first-letter:me-2 first-letter:text-5xl first-letter:font-bold">Once upon a time...</p>
<dialog class="backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm">...</dialog>
<label class="after:ms-0.5 after:text-status-fail after:content-['*']">Email</label>
```

`sr-only` and `hidden` are not interchangeable. `hidden` is `display: none`, which removes the element from the accessibility tree. `sr-only` clips it to a 1px box so assistive technology still reads it. `not-sr-only` reverses it, for example to show a "skip to content" link on focus: `sr-only focus:not-sr-only`.

### 3.9 Media and Feature Variants

| Variant | Compiles to | Typical use |
| --- | --- | --- |
| `dark:` | `@media (prefers-color-scheme: dark)` by default | Dark theme (Stage 4 adds a class-based toggle) |
| `motion-safe:`, `motion-reduce:` | `@media (prefers-reduced-motion: no-preference / reduce)` | Disable transforms and transitions for users who asked |
| `contrast-more:`, `contrast-less:` | `@media (prefers-contrast: …)` | Stronger borders and text |
| `forced-colors:` | `@media (forced-colors: active)` | Windows High Contrast fixes |
| `print:` | `@media print` | Hide navigation, force black text |
| `portrait:`, `landscape:` | orientation queries | Kiosk and tablet layouts |
| `pointer-fine:`, `pointer-coarse:` (4.1+) | `@media (pointer: …)` | Larger hit targets on touch screens |
| `supports-[display:grid]:` | `@supports (display: grid)` | Progressive enhancement |
| `noscript:` (4.1+) | `@media (scripting: none)` | Show fallbacks when JS is off |
| `starting:` | `@starting-style { … }` | Entry transitions for elements that appear |

```html
<!-- Respect reduced motion: animate only when the user has not opted out -->
<svg class="size-5 motion-safe:animate-spin" viewBox="0 0 24 24">...</svg>

<!-- Bigger tap targets on touch devices -->
<a href="/settings" class="px-2 py-1 pointer-coarse:px-4 pointer-coarse:py-3">Settings</a>

<!-- A popover that fades in when it opens, using @starting-style -->
<div popover id="menu" class="rounded-xl p-4 opacity-100 transition-discrete transition-opacity starting:open:opacity-0">
  Menu content
</div>
<button type="button" popovertarget="menu">Open menu</button>
```

`starting:` sets the values an element transitions *from* when it first renders or leaves `display: none`. `transition-discrete` (`transition-behavior: allow-discrete`) lets `display` itself participate, so the element stays visible until the fade completes.

### 3.10 Child and Descendant Variants: `*:` and `**:`

`*:` styles direct children from the parent; `**:` styles all descendants. They are handy when you do not control the children's markup, such as CMS output or a third-party widget:

```html
<ul class="flex flex-wrap gap-2 *:rounded-full *:bg-slate-100 *:px-3 *:py-1 *:text-sm">
  <li>css</li>
  <li>design-system</li>
  <li>oklch</li>
</ul>
```

```css
:is(.\*\:rounded-full > *) { border-radius: calc(infinity * 1px); }
```

The rule has the specificity of one class, the same as a utility on the child, and child-variant rules are emitted after ordinary utilities. So a class on an individual child **cannot** override a `*:` rule for the same property: `*:bg-slate-100` on the parent beats `bg-brand-50` on one child. If one child needs to differ, drop `*:` for that property and put classes on the children, or narrow the variant, for example `*:not-first:bg-slate-100`. For long-form content you write yourself, prefer the official `@tailwindcss/typography` plugin (`prose`), which styles rendered Markdown with tuned typographic rhythm.

### 3.11 Custom Variants with `@custom-variant`

When the built-in variants do not express a state your app has, register one in CSS. The variant becomes usable with every utility and stacks with every other variant.

```css
@import "tailwindcss";

/* A theme selected by an attribute on any ancestor */
@custom-variant theme-midnight (&:where([data-theme=midnight] *));

/* A state exposed by your own component library */
@custom-variant loading (&:where([aria-busy=true], [aria-busy=true] *));

/* Hover that also needs a fine pointer: block form with @slot */
@custom-variant hover-fine {
  @media (hover: hover) and (pointer: fine) {
    &:hover {
      @slot;
    }
  }
}
```

```html
<main data-theme="midnight">
  <section class="bg-white theme-midnight:bg-slate-950">
    <button type="button" aria-busy="true" class="loading:cursor-wait loading:opacity-60 hover-fine:underline">Saving</button>
  </section>
</main>
```

The `&` stands for the element that has the class; `@slot` marks where the utility's declarations go. Inside your own CSS, `@variant` applies any variant, built-in or custom, to hand-written rules, as `src/app.css` does with `@variant dark` inside `@utility surface`.

### 3.12 Pitfalls

| Pitfall | Symptom | Fix |
| --- | --- | --- |
| `peer` after the element that reacts | `peer-checked:` does nothing | Move the `peer` element earlier in the DOM; CSS only selects later siblings |
| Hover-only reveal | Action buttons never appear on phones | Add `group-focus-within:visible` and a touch fallback such as `pointer-coarse:visible` |
| `focus:` ring on buttons | A ring flashes on every mouse click | Use `focus-visible:` for buttons and links |
| `peer-invalid:` on required fields | Error text visible on page load | `peer-user-invalid:` (4.1+) |
| Nested `group` without names | Inner elements react when an outer card is hovered | `group/item` and `group-hover/item:` |
| Container query with no container | `@md:` utilities never apply | Add `@container` to an ancestor |
| `@container` on an element sized by its content | Container collapses to zero width | Give it a width from its parent (grid track, `w-full`) |
| Wrong stacking order after upgrading | `first:*:pt-0` now pads the children of a first-child element instead of the first child | Reverse to left-to-right: `*:first:pt-0` |
| `hidden` used for screen-reader text | Labels vanish for assistive tech | `sr-only` |
| `has-*` on `body` or `html` | Typing or animation feels sluggish on large pages | Scope `has-*` to the component that needs it |
| Animations ignore user settings | Motion-sensitive users get spinning and sliding UI | `motion-safe:` for decorative motion, `motion-reduce:transition-none` on transitions |

### 3.13 Best Practices

- **Let one attribute drive state**: toggle `aria-expanded` or `data-state` in JavaScript and style with `aria-*:` or `data-*:`, so visuals and accessibility cannot disagree.
- **Use `focus-visible:` for buttons and links, `focus:` for text inputs**: matches what keyboard and mouse users expect.
- **Never hide essential actions behind `hover:` alone**: v4 does not apply hover styles on touch devices.
- **Name groups and peers once components nest**: `group/item` is cheap insurance against surprise matches.
- **Use container queries for components, media queries for pages**: a component should not know where it is placed.
- **Keep real form controls in the DOM**: `sr-only` plus `peer-*` gives custom visuals without losing keyboard and screen-reader support.
- **Register app-specific states with `@custom-variant`**: `loading:` reads better than `[&[aria-busy=true]]:` repeated in 40 files.

### 3.14 Hands-on Exercise

Build an accessible toggle switch in `site/states.html` using only HTML and Tailwind classes:

- a real `<input type="checkbox">` that stays focusable and is announced by screen readers,
- a 44×24px track that turns `brand-600` when checked,
- a white knob drawn with `after:` that slides right when checked,
- a visible focus ring on the track when the checkbox has keyboard focus,
- a text label that toggles the switch when clicked.

Verify with the keyboard: Tab to the switch, press Space, and check that the knob moves and the focus ring is visible. Then run `npm test`: the suite checks that `peer-checked:` compiles to `:is(:where(.peer):checked~*)`.

Solution: the `#exercise-3` element in [`site/states.html`](site/states.html).

[Back to top ⤴️](#-table-of-contents)

---

## 4. Stage 4: Dark Mode, OKLCH Theming & Design Tokens

This stage turns the `@theme` tokens from Stage 1.7 into a themeable system: dark mode driven by the operating system or by a user toggle, OKLCH palettes, and semantic tokens that components consume instead of raw palette names.

### 4.1 Theme Switching: System Preference vs a Manual Toggle

By default `dark:` compiles to `@media (prefers-color-scheme: dark)`, so the page follows the operating system with no JavaScript. To let users override the system setting, redefine the `dark` variant to look for a class (or attribute) on an ancestor:

```css
@import "tailwindcss";

/* dark: now matches when <html class="dark"> is set, instead of the media query */
@custom-variant dark (&:where(.dark, .dark *));
```

v3 configured this with `darkMode: "class"` or `darkMode: "selector"` in `tailwind.config.js`. In v4 the variant definition lives in CSS, and you can point it at anything, for example `[data-theme=dark]`.

```mermaid
flowchart TD
    TOGGLE["User picks light, dark or system"] --> SCRIPT["Inline script in head"]
    SCRIPT -->|"adds or removes the class"| HTML["html element with class dark"]
    HTML -->|"dark: variants match"| DARKUI["dark:bg-slate-950 dark:text-slate-100"]
    SCRIPT -->|"no class"| LIGHTUI["unprefixed: bg-white text-slate-900"]
    OS["prefers-color-scheme"] -->|"used when the choice is system"| SCRIPT
```

#### Theme toggle without a flash of the wrong theme

The script must run in `<head>`, before the body renders. A deferred or bundled script applies the class after first paint, and users on a dark system see a white flash.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <script>
      // Runs before first paint. "theme" is "light", "dark", or absent (follow the system).
      (function () {
        let saved = null;
        try { saved = localStorage.getItem("theme"); } catch (e) {}
        const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const dark = saved === "dark" || (saved === null && systemDark);
        document.documentElement.classList.toggle("dark", dark);
        document.documentElement.style.colorScheme = dark ? "dark" : "light";
      })();
    </script>
    <link rel="stylesheet" href="assets/app.css" />
  </head>
  <body class="bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <select id="theme-select" aria-label="Theme">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
    <script>
      const select = document.getElementById("theme-select");
      select.value = localStorage.getItem("theme") ?? "system";
      select.addEventListener("change", () => {
        if (select.value === "system") localStorage.removeItem("theme");
        else localStorage.setItem("theme", select.value);
        const dark = select.value === "dark" ||
          (select.value === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
        document.documentElement.classList.toggle("dark", dark);
        document.documentElement.style.colorScheme = dark ? "dark" : "light";
      });
    </script>
  </body>
</html>
```

Setting `color-scheme` as well as the class makes native controls, scrollbars and form fields match the theme.

[Back to top ⤴️](#-table-of-contents)

---

## 5. Stage 5: Components, CVA & the cn() Pattern

Once the same cluster of classes appears in several places, extract a component in your template language (a partial, a Blade component, a React or Vue component) rather than a CSS class. The helpers in this stage, `clsx`, `tailwind-merge` and Class Variance Authority, are JavaScript libraries, so these examples are TypeScript and React, the ecosystem they were built for.

### 5.1 The `cn()` Helper: Safe Merging of Conflicting Classes

When a reusable component accepts a `className` prop, the caller's classes often conflict with the defaults (`p-4` passed to a component that already has `p-2`). Joining the strings gives `"p-2 p-4"`, and which one wins depends on the order of the rules in the generated CSS, not on the order in the attribute.

`clsx` handles conditional classes; `tailwind-merge` understands which utilities set the same property and keeps only the last one:

```ts
// src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// cn("px-2 py-1 bg-red-500", "px-4 bg-blue-600")
// -> "py-1 px-4 bg-blue-600": px-2 and bg-red-500 are removed
```

Use a `tailwind-merge` major version that matches your Tailwind major (v3 of `tailwind-merge` targets Tailwind v4). If you add custom tokens or `@utility` classes, extend its config so it knows which group they belong to.

### 5.2 Building Variant APIs with Class Variance Authority (CVA)

```tsx
// src/components/Button.tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-medium text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-500 shadow-xs",
        secondary: "bg-slate-800 text-slate-200 hover:bg-slate-700 focus-visible:outline-slate-400 border border-slate-700",
        danger: "bg-rose-600 text-white hover:bg-rose-500 focus-visible:outline-rose-500 shadow-xs",
        ghost: "text-slate-300 hover:bg-slate-800 hover:text-white",
        link: "text-indigo-400 underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-8 px-3 text-xs gap-1.5",
        md: "h-10 px-4 text-sm gap-2",
        lg: "h-12 px-6 text-base gap-2.5",
        icon: "size-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        aria-busy={isLoading || undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {isLoading && (
          <svg aria-hidden="true" className="motion-safe:animate-spin -ml-1 mr-2 size-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
```

All class strings are complete literals, so the scanner finds every variant. `cn(buttonVariants(...), className)` lets the caller override any default without a conflict.

[Back to top ⤴️](#-table-of-contents)

---

## 6. Stage 6: The v4 Engine, Plugins & Build Optimization

### 6.1 The Oxide Engine and CSS-First Configuration

Tailwind v4 rewrote the engine. The file scanner and candidate extraction moved to Rust (the Oxide engine), the CSS parser was rewritten for speed, and Lightning CSS handles nesting, vendor prefixes and minification. The Tailwind team's own benchmarks for 4.0 reported full builds several times faster than v3 and incremental rebuilds that finish in microseconds when no new classes appear.

Configuration lives in the stylesheet:

```css
/* app.css in Tailwind v4 */
@import "tailwindcss";

@theme {
  /* Design tokens defined directly in CSS */
  --font-display: "Outfit", sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  /* Custom colour tokens in OKLCH */
  --color-brand-primary: oklch(0.65 0.22 260);
  --color-brand-accent: oklch(0.75 0.18 150);

  /* Extra sizing tokens: w-128, max-w-144 ... */
  --spacing-128: 32rem;
  --spacing-144: 36rem;

  /* Custom animation */
  --animate-pulse-slow: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Custom reusable utility */
@utility glass-card {
  background: color-mix(in oklch, var(--color-slate-900) 80%, transparent);
  backdrop-filter: blur(12px);
  border: 1px solid color-mix(in oklch, var(--color-slate-700) 40%, transparent);
  box-shadow: 0 8px 32px 0 rgb(0 0 0 / 0.37);
}
```

[Back to top ⤴️](#-table-of-contents)

---

## M1. Masterclass: Production UI Component Gallery

Seven larger components built only from utilities, in a dark style. Each one combines several Stage 1-3 techniques; read them as worked examples of how utilities compose into real interfaces. They use the default palette, so you can paste them into any v4 project.

### M1.1 How the Components Are Composed

Every component below follows the same layering, from the outside in. Recognising the layers is what makes a 20-class element readable.

```mermaid
flowchart TB
    A["Placement: sticky, fixed, z-*, inset-*"] --> B["Box: w-*, max-w-*, p-*, overflow-*"]
    B --> C["Surface: bg-*, border-*, rounded-*, shadow-*, backdrop-blur-*"]
    C --> D["Inner layout: flex or grid, gap-*, items-*, justify-*"]
    D --> E["Content: text-*, font-*, tracking-*, truncate"]
    E --> F["State: hover:, focus-visible:, group-open:, transition-*"]
```

| Layer | Example from the gallery | Rule of thumb |
| --- | --- | --- |
| Placement | `sticky top-0 z-40` on the header | Only on the outermost element of a component. |
| Box | `w-screen max-w-md` on the drawer | Width limits belong to the component; outer spacing belongs to the parent. |
| Surface | `bg-slate-950/75 backdrop-blur-xl border-b` | Translucency plus blur needs something behind it to blur. |
| Inner layout | `flex items-center justify-between` | One layout system per element. |
| Content | `font-mono text-[11px] uppercase tracking-wider` | Repeated content styles are a sign to extract a component. |
| State | `hover:bg-slate-800/40 transition-colors` | Transition only the properties that change. |

### M1.2 Data Table with Status Badges
A responsive table with a filter bar, status pills and row actions. The wrapper scrolls horizontally on narrow screens instead of squashing columns.

```html
<div class="w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xl">
  <!-- Table Header Controls -->
  <div class="flex flex-col gap-4 border-b border-slate-800 p-5 sm:flex-row sm:items-center sm:justify-between">
    <div>
      <h3 class="text-base font-semibold text-slate-100">Production Deployments</h3>
      <p class="text-xs text-slate-400 mt-1">Real-time status of microservices running across global clusters.</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="relative">
        <input 
          type="text" 
          placeholder="Filter services..." 
          class="w-64 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
        />
      </div>
      <button class="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 transition-colors shadow-sm">
        <span>Deploy Pipeline</span>
      </button>
    </div>
  </div>

  <!-- Scrollable Table Body -->
  <div class="overflow-x-auto">
    <table class="w-full text-left text-xs text-slate-300">
      <thead class="border-b border-slate-800 bg-slate-950/60 font-mono text-[11px] uppercase tracking-wider text-slate-400">
        <tr>
          <th class="px-5 py-3.5">Service Name</th>
          <th class="px-5 py-3.5">Cluster / Region</th>
          <th class="px-5 py-3.5">Commit Hash</th>
          <th class="px-5 py-3.5">Status</th>
          <th class="px-5 py-3.5">P99 Latency</th>
          <th class="px-5 py-3.5 text-right">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-800/60">
        <tr class="hover:bg-slate-800/40 transition-colors">
          <td class="px-5 py-4 font-medium text-slate-100">
            <span class="flex items-center gap-2"><span class="size-2 rounded-full bg-emerald-400"></span>auth-service</span>
          </td>
          <td class="px-5 py-4 font-mono text-slate-400">us-east-1 (N. Virginia)</td>
          <td class="px-5 py-4 font-mono text-indigo-400">f9d8a21</td>
          <td class="px-5 py-4">
            <span class="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
              Healthy
            </span>
          </td>
          <td class="px-5 py-4 font-mono">11.4 ms</td>
          <td class="px-5 py-4 text-right">
            <button class="text-slate-400 hover:text-slate-200 font-medium">Rollback</button>
          </td>
        </tr>
        <tr class="hover:bg-slate-800/40 transition-colors">
          <td class="px-5 py-4 font-medium text-slate-100">
            <span class="flex items-center gap-2"><span class="size-2 rounded-full bg-amber-400 motion-safe:animate-pulse"></span>payment-gateway</span>
          </td>
          <td class="px-5 py-4 font-mono text-slate-400">eu-west-1 (Ireland)</td>
          <td class="px-5 py-4 font-mono text-indigo-400">3b4c120</td>
          <td class="px-5 py-4">
            <span class="inline-flex items-center rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-400 border border-amber-500/20">
              Degraded
            </span>
          </td>
          <td class="px-5 py-4 font-mono text-amber-400">148.9 ms</td>
          <td class="px-5 py-4 text-right">
            <button class="text-slate-400 hover:text-slate-200 font-medium">Restart</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

### M1.3 Glass Navigation Header
A sticky header with a translucent, blurred background, a search button with a keyboard shortcut hint, a notification indicator and an avatar.

```html
<header class="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
  <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
    <!-- Brand Logo -->
    <div class="flex items-center gap-6">
      <a href="/" class="flex items-center gap-2.5">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-tr from-indigo-600 to-sky-500 shadow-md shadow-indigo-500/20">
          <span class="font-bold text-white text-base">H</span>
        </div>
        <span class="text-base font-bold tracking-tight text-white">HubScale</span>
      </a>
      <nav class="hidden md:flex items-center gap-1 text-sm font-medium text-slate-300">
        <a href="#overview" class="rounded-lg px-3 py-1.5 text-white bg-slate-800/60">Dashboard</a>
        <a href="#deployments" class="rounded-lg px-3 py-1.5 hover:text-white hover:bg-slate-800/40 transition-colors">Clusters</a>
        <a href="#security" class="rounded-lg px-3 py-1.5 hover:text-white hover:bg-slate-800/40 transition-colors">Security</a>
        <a href="#telemetry" class="rounded-lg px-3 py-1.5 hover:text-white hover:bg-slate-800/40 transition-colors">Telemetry</a>
      </nav>
    </div>

    <!-- Right Controls -->
    <div class="flex items-center gap-3">
      <!-- Search Input with Keyboard Shortcut -->
      <button class="hidden sm:flex items-center gap-3 rounded-lg border border-slate-700/60 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-400 hover:border-slate-600 transition-colors">
        <span>Search metrics or logs...</span>
        <kbd class="rounded border border-slate-700 bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono text-slate-300">⌘K</kbd>
      </button>

      <!-- Notification Bell -->
      <button type="button" aria-label="Notifications" class="relative rounded-lg p-2 text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 transition-colors">
        <span class="absolute top-1.5 right-1.5 flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
        </span>
        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      </button>

      <!-- User Avatar -->
      <div class="h-8 w-8 rounded-full ring-2 ring-indigo-500/40 overflow-hidden">
        <img src="/profile.jpg" alt="Admin Avatar" class="h-full w-full object-cover" />
      </div>
    </div>
  </div>
</header>
```

### M1.4 Slide-Over Drawer with Backdrop
A slide-over panel for inspectors and settings. In production render it inside a `<dialog>` opened with `showModal()`, so focus is trapped and Escape closes it.

```html
<!-- Backdrop Container -->
<div class="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm transition-opacity">
  <div class="fixed inset-y-0 right-0 flex max-w-full pl-10">
    <div class="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between">
      <!-- Drawer Header -->
      <div class="p-6 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h3 class="text-base font-semibold text-slate-100">Node Configuration</h3>
          <p class="text-xs text-slate-400 mt-1">Adjust resource allocations and autoscaling limits.</p>
        </div>
        <button type="button" aria-label="Close panel" class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
          &times;
        </button>
      </div>

      <!-- Drawer Content Form -->
      <div class="p-6 space-y-5 overflow-y-auto flex-1">
        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1.5">Node Instance Type</label>
          <select class="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-200 focus:border-indigo-500 focus:outline-hidden">
            <option>c6g.2xlarge (8 vCPU, 16 GiB Memory)</option>
            <option>c6g.4xlarge (16 vCPU, 32 GiB Memory)</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1.5">Max Replicas</label>
          <input type="number" value="12" class="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-200 focus:border-indigo-500 focus:outline-hidden" />
        </div>

        <div>
          <label class="block text-xs font-medium text-slate-300 mb-1.5">Target CPU Utilization (%)</label>
          <input type="range" min="30" max="90" value="70" class="w-full accent-indigo-500" />
          <div class="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>30% (Conservative)</span>
            <span>70% (Optimal)</span>
            <span>90% (Aggressive)</span>
          </div>
        </div>
      </div>

      <!-- Drawer Footer -->
      <div class="p-6 border-t border-slate-800 flex items-center justify-end gap-3 bg-slate-950/40">
        <button class="rounded-lg px-4 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 transition-colors">Cancel</button>
        <button class="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-500 transition-colors shadow-sm">Save Allocations</button>
      </div>
    </div>
  </div>
</div>
```

### M1.5 Product Card with Variant Pills and Rating
```html
<div class="mx-auto max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-xl transition-all duration-300 hover:border-slate-700">
  <!-- Product Image with Badge -->
  <div class="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-950">
    <img src="/product-headphones.jpg" alt="Wireless Studio Monitors" class="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105" />
    <span class="absolute top-3 left-3 rounded-full bg-indigo-600/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
      Studio Edition
    </span>
  </div>

  <!-- Product Info -->
  <div class="mt-4">
    <div class="flex items-center justify-between">
      <span class="text-xs font-mono uppercase tracking-wider text-slate-400">Audio Hardware</span>
      <div class="flex items-center gap-1 text-amber-400">
        <svg class="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
        <span class="text-xs font-bold text-slate-200">4.9</span>
        <span class="text-[11px] text-slate-500">(128)</span>
      </div>
    </div>
    <h3 class="mt-1 text-base font-semibold text-slate-100">Apex Wireless Planar Monitors</h3>
    <p class="mt-1 text-xs text-slate-400 line-clamp-2">Ultra-low distortion planar magnetic drivers with active spatial acoustic calibration.</p>
  </div>

  <!-- Color Variant Pills -->
  <div class="mt-4 flex items-center gap-2">
    <button type="button" aria-label="Black" aria-pressed="true" class="size-5 rounded-full bg-slate-900 ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-900"></button>
    <button type="button" aria-label="Silver" aria-pressed="false" class="size-5 rounded-full bg-slate-400 hover:ring-2 hover:ring-slate-400 hover:ring-offset-2 hover:ring-offset-slate-900 transition-all"></button>
    <button type="button" aria-label="Bronze" aria-pressed="false" class="size-5 rounded-full bg-amber-700 hover:ring-2 hover:ring-amber-700 hover:ring-offset-2 hover:ring-offset-slate-900 transition-all"></button>
  </div>

  <!-- Price & Purchase Action -->
  <div class="mt-5 flex items-center justify-between pt-4 border-t border-slate-800">
    <div>
      <span class="text-[11px] text-slate-500 line-through">$399.00</span>
      <p class="text-lg font-bold text-white">$329.00</p>
    </div>
    <button class="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500 transition-colors active:scale-95">
      <span>Add to Cart</span>
    </button>
  </div>
</div>
```

### M1.6 Metrics Sparkline Grid
```html
<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <div class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <div class="flex items-center justify-between">
      <span class="text-xs font-medium uppercase tracking-wider text-slate-400">Database IOPS</span>
      <span class="rounded bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] text-indigo-400">Aurora PG</span>
    </div>
    <div class="mt-2 flex items-baseline gap-2">
      <span class="text-2xl font-bold text-white">48,290</span>
      <span class="text-xs font-medium text-emerald-400">↑ 12% peak</span>
    </div>
    <div class="mt-4 h-10 w-full overflow-hidden">
      <!-- Simulated SVG Sparkline Curve -->
      <svg class="h-full w-full stroke-indigo-500 stroke-2 fill-none" viewBox="0 0 100 25" preserveAspectRatio="none">
        <path d="M0 20 Q 20 5, 40 18 T 80 8 T 100 4" />
      </svg>
    </div>
  </div>

  <div class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <div class="flex items-center justify-between">
      <span class="text-xs font-medium uppercase tracking-wider text-slate-400">Edge Cache Hit Ratio</span>
      <span class="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">Cloudflare</span>
    </div>
    <div class="mt-2 flex items-baseline gap-2">
      <span class="text-2xl font-bold text-white">99.4%</span>
      <span class="text-xs font-medium text-slate-400">Bandwidth saved: 4.8 TB</span>
    </div>
    <div class="mt-4 h-10 w-full overflow-hidden">
      <svg class="h-full w-full stroke-emerald-400 stroke-2 fill-none" viewBox="0 0 100 25" preserveAspectRatio="none">
        <path d="M0 15 Q 30 14, 50 10 T 80 5 T 100 3" />
      </svg>
    </div>
  </div>

  <div class="rounded-xl border border-slate-800 bg-slate-900 p-5">
    <div class="flex items-center justify-between">
      <span class="text-xs font-medium uppercase tracking-wider text-slate-400">TLS Handshake Time</span>
      <span class="rounded bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-400">Global P95</span>
    </div>
    <div class="mt-2 flex items-baseline gap-2">
      <span class="text-2xl font-bold text-white">8.6 ms</span>
      <span class="text-xs font-medium text-emerald-400">TLS 1.3 0-RTT</span>
    </div>
    <div class="mt-4 h-10 w-full overflow-hidden">
      <svg class="h-full w-full stroke-sky-400 stroke-2 fill-none" viewBox="0 0 100 25" preserveAspectRatio="none">
        <path d="M0 12 Q 25 18, 50 14 T 75 16 T 100 9" />
      </svg>
    </div>
  </div>
</div>
```

### M1.7 Settings and API Key Management Page
```html
<div class="mx-auto max-w-4xl space-y-8 rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
  <!-- Section 1: Profile Information -->
  <div class="border-b border-slate-800 pb-8">
    <h3 class="text-lg font-bold text-white">Organization Profile</h3>
    <p class="text-xs text-slate-400 mt-1">This information will be displayed across team workspace invitations.</p>

    <div class="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div>
        <label class="block text-xs font-semibold text-slate-300 mb-2">Team Name</label>
        <input 
          type="text" 
          value="Core Platform Engineering" 
          class="w-full rounded-lg border border-slate-700 bg-slate-800/90 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-slate-300 mb-2">Billing Contact Email</label>
        <input 
          type="email" 
          value="billing-core@platform.internal" 
          class="w-full rounded-lg border border-slate-700 bg-slate-800/90 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div class="sm:col-span-2">
        <label class="block text-xs font-semibold text-slate-300 mb-2">Organization Slug</label>
        <div class="flex rounded-lg shadow-sm">
          <span class="inline-flex items-center rounded-l-lg border border-r-0 border-slate-700 bg-slate-800 px-3 text-xs text-slate-400">
            https://hubscale.io/org/
          </span>
          <input 
            type="text" 
            value="core-platform" 
            class="w-full rounded-r-lg border border-slate-700 bg-slate-800/90 px-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>
  </div>

  <!-- Section 2: API Keys Management Table -->
  <div class="border-b border-slate-800 pb-8">
    <div class="flex items-center justify-between">
      <div>
        <h3 class="text-lg font-bold text-white">API Authentication Keys</h3>
        <p class="text-xs text-slate-400 mt-1">Secret tokens used to authenticate CI/CD deployment agents and telemetry pipelines.</p>
      </div>
      <button class="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors shadow-sm">
        <span>Generate New Key</span>
      </button>
    </div>

    <div class="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60">
      <table class="w-full text-left text-xs text-slate-300">
        <thead class="border-b border-slate-800 bg-slate-900/90 font-mono text-[11px] uppercase tracking-wider text-slate-400">
          <tr>
            <th class="px-4 py-3">Key Label</th>
            <th class="px-4 py-3">Token Prefix</th>
            <th class="px-4 py-3">Permissions</th>
            <th class="px-4 py-3">Created Date</th>
            <th class="px-4 py-3 text-right">Revocation</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-800/80">
          <tr>
            <td class="px-4 py-3.5 font-medium text-white">github-actions-prod</td>
            <td class="px-4 py-3.5 font-mono text-indigo-400">hb_live_99d1...</td>
            <td class="px-4 py-3.5">
              <span class="rounded bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] text-indigo-400">deploy:write</span>
            </td>
            <td class="px-4 py-3.5 text-slate-400">Sep 14, 2026</td>
            <td class="px-4 py-3.5 text-right">
              <button class="text-rose-400 hover:text-rose-300 font-medium">Revoke</button>
            </td>
          </tr>
          <tr>
            <td class="px-4 py-3.5 font-medium text-white">datadog-metrics-agent</td>
            <td class="px-4 py-3.5 font-mono text-indigo-400">hb_live_14a0...</td>
            <td class="px-4 py-3.5">
              <span class="rounded bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-400">metrics:read</span>
            </td>
            <td class="px-4 py-3.5 text-slate-400">Aug 02, 2026</td>
            <td class="px-4 py-3.5 text-right">
              <button class="text-rose-400 hover:text-rose-300 font-medium">Revoke</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Section 3: Danger Zone -->
  <div class="rounded-xl border border-rose-900/40 bg-rose-950/10 p-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h4 class="text-sm font-bold text-rose-300">Delete Organization Workspace</h4>
        <p class="text-xs text-rose-400/80 mt-1">Permanently remove all clusters, telemetry logs, and billing subscriptions. This action cannot be undone.</p>
      </div>
      <button class="rounded-lg border border-rose-600/50 bg-rose-600/20 px-4 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-600 hover:text-white transition-colors">
        Delete Workspace
      </button>
    </div>
  </div>
</div>
```

### M1.8 Disclosure FAQ with details and summary
Native `<details>` elements need no JavaScript and are keyboard accessible. `group-open:` rotates the chevron when a panel is open.

```html
<div class="mx-auto max-w-3xl divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900 shadow-xl">
  <!-- FAQ Item 1 -->
  <details class="group p-6" open>
    <summary class="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-100 transition-colors hover:text-indigo-400">
      <span class="text-sm sm:text-base">How does Tailwind v4 decide which CSS to generate, compared to v3?</span>
      <span class="ml-4 flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-400 group-open:rotate-180 group-open:bg-indigo-600/20 group-open:text-indigo-400 transition-transform duration-300">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <p class="mt-4 text-xs sm:text-sm leading-relaxed text-slate-400">
      Neither version "purges" anymore. Both generate only the classes the scanner finds. v4 moves the scanner to Rust, detects sources automatically (respecting .gitignore), and is configured with @source instead of a content array.
    </p>
  </details>

  <!-- FAQ Item 3 -->
  <details class="group p-6">
    <summary class="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-100 transition-colors hover:text-indigo-400">
      <span class="text-sm sm:text-base">How should design teams handle custom brand fonts with Tailwind?</span>
      <span class="ml-4 flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-400 group-open:rotate-180 group-open:bg-indigo-600/20 group-open:text-indigo-400 transition-transform duration-300">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <p class="mt-4 text-xs sm:text-sm leading-relaxed text-slate-400">
      In Tailwind v4, declare custom font families inside the <code>@theme</code> block using CSS custom properties: <code>--font-display: "Cabinet Grotesk", sans-serif;</code>. Load the font itself with <code>@font-face</code> or a font service, then use <code>font-display</code> on any element.
    </p>
  </details>

  <!-- FAQ Item 2 -->
  <details class="group p-6">
    <summary class="flex cursor-pointer list-none items-center justify-between font-semibold text-slate-100 transition-colors hover:text-indigo-400">
      <span class="text-sm sm:text-base">Can Tailwind CSS be safely used with Shadow DOM or Web Components?</span>
      <span class="ml-4 flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-400 group-open:rotate-180 group-open:bg-indigo-600/20 group-open:text-indigo-400 transition-transform duration-300">
        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </span>
    </summary>
    <p class="mt-4 text-xs sm:text-sm leading-relaxed text-slate-400">
      Yes, with care. Adopt the compiled stylesheet into each shadow root with <code>adoptedStyleSheets</code>. v4 emits its theme variables on <code>:root, :host</code>, so tokens resolve inside the shadow tree, but <code>@property</code> registrations only take effect at document level, so also load the stylesheet once in the main document.
    </p>
  </details>
</div>
```

[Back to top ⤴️](#-table-of-contents)

---

## 7. Stage 7: Staff Tailwind CSS Frontend Interview Handbook & Cheatsheet

Fifty questions in four groups, followed by a one-page cheatsheet. Answers reflect Tailwind v4.3.

### 7.1 Core Concepts (Q1-Q10)

#### Q1. Why does Tailwind CSS achieve a plateaued CSS bundle size while traditional CSS scales linearly?

Hand-written CSS grows with every feature, because each new component brings new selectors. Utility CSS grows with the number of *distinct utilities* the project uses. A new component mostly reuses `flex`, `p-4`, `text-sm` and `rounded-lg`, which are already in the bundle, so the stylesheet levels off as the codebase grows. The starter project's three pages compile to about 29 KB minified and 6 KB gzipped, and adding a fourth page built from the same vocabulary adds almost nothing.

#### Q2. What is the purpose of `tailwind-merge` and why is string concatenation (`clsx`) insufficient for component styling?

`clsx` conditionally concatenates class strings, but cannot parse CSS property conflicts. If a base component has `p-2` and a parent passes `p-4`, `clsx('p-2', 'p-4')` yields `"p-2 p-4"`. In CSS, which padding wins depends entirely on source order in the generated stylesheet, not order in the `class` attribute. `tailwind-merge` understands Tailwind's utility taxonomy and removes preceding conflicting classes (`p-2`), guaranteeing predictable overrides.

#### Q3. How does the JIT (Just-In-Time) compiler scan files for class names?

The scanner reads every source file as plain text, splits it into tokens that could be class names, and keeps those that match a known utility or variant. It never runs JavaScript or parses templates, which is why it works with any language and why classes assembled at runtime, such as `` `bg-${color}-500` ``, are invisible to it. Write complete class names in a lookup table or list them with `@source inline()`. In v4 the scanner is written in Rust (Oxide) and finds sources automatically, skipping `.gitignore`d files, binaries and `node_modules`.

#### Q4. How does Tailwind v4 differ from Tailwind v3 in configuration architecture?

v3 is configured in JavaScript (`tailwind.config.js` with `content`, `theme`, `plugins`) and runs as a PostCSS plugin behind three `@tailwind` directives. v4 is configured in CSS: `@import "tailwindcss"`, tokens in `@theme`, sources in `@source`, custom utilities in `@utility`, custom variants in `@custom-variant`, and JavaScript plugins loaded with `@plugin`. The engine was rewritten, with a Rust scanner and Lightning CSS for transforms, and a v3 config can still be loaded during migration with `@config`.

#### Q5. What are the performance implications of using arbitrary values like `top-[17px]`?

An arbitrary value such as `top-[17px]` generates exactly one rule, like any other utility, so the cost is not bundle size. The cost is consistency: every arbitrary value is a number outside the design scale that nobody else can discover or reuse. Use them for genuine one-offs (aligning an icon), for CSS functions (`grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]`), and for runtime variables with the v4 shorthand `h-(--navbar-height)`. A value that appears twice belongs in `@theme`.

#### Q6. How does Tailwind handle `@apply` and why is it frequently considered an anti-pattern?

`@apply` inlines Tailwind utility styles into custom semantic CSS selectors. While it seems familiar to developers coming from Sass or BEM, it recreates all the classic drawbacks of semantic CSS: growing stylesheet size, naming fatigue, and broken JIT dead-code elimination. Instead of extracting classes with `@apply`, developers should extract reusable template components (e.g., React components, Blade components, or Vue components) using atomic utilities directly.

#### Q7. What is the difference between `group-hover:` and `peer-hover:`?

`group-hover:` styles a child element when its parent ancestor (marked with `group`) is hovered. In contrast, `peer-hover:` styles an adjacent sibling element when a preceding sibling (marked with `peer`) is hovered. Peers must be preceding siblings in the DOM due to CSS subsequent-sibling selector semantics (`~`).

#### Q8. How do Tailwind Container Queries (`@container`) improve modular UI development?

Traditional media queries inspect the global browser viewport. If a card is placed inside a narrow 300px sidebar, a viewport media query cannot distinguish it from a card placed in a 1200px main content area. Container queries let a component respond to the width of its nearest ancestor marked `@container` (in Tailwind, `@md:flex-row` or `@min-[400px]:flex-row`), making components truly self-contained and universally portable.

#### Q9. What is the specificity of classes generated by Tailwind CSS?

Generated utilities live in the native `@layer utilities` cascade layer, after `theme`, `base` and `components`, so any utility beats any rule in an earlier layer regardless of selector weight. Inside the layer a plain utility has single-class specificity (`0-1-0`); pseudo-class variants add to it (`hover:bg-x` is `0-2-0`), while media and container variants add nothing. Between equal-specificity utilities, the order Tailwind emits them decides, which is why two utilities for the same property on one element is a bug.

#### Q10. How do you prevent layout shifts when lazy loading responsive images with Tailwind?

Use `aspect-video` (or `aspect-16/9`) or `aspect-square` utility classes along with `object-cover` and explicit `w-full`. This reserves the exact geometric space in the DOM before the image network payload finishes downloading, eliminating Cumulative Layout Shift (CLS).

### 7.2 Internals & Performance (Q11-Q20)

#### Q11. What is the difference between `ring` and `border` utilities?

`border` sets `border-width`, which takes up space: with `box-sizing: border-box` it shrinks the content box, and adding or removing a border on hover shifts content by a pixel. `ring` is drawn with `box-shadow`, which never affects layout, so it can appear on focus or selection without moving anything. Rings can also be offset (`ring-offset-2`) to create a gap. In v4 bare `ring` is 1px `currentColor`; use `ring-2`, `ring-3` and a colour explicitly. For focus indicators prefer `outline-*`, because box shadows are removed in forced-colours mode and outlines are not.

#### Q12. How does Tailwind v4 eliminate the need for `postcss.config.js` and `tailwind.config.js`?

v4 needs neither file by default. Configuration lives in the CSS entry file, so `tailwind.config.js` is gone (load one with `@config` only while migrating). PostCSS is just one of several integrations: `@tailwindcss/vite` hooks into Vite's module graph, `@tailwindcss/cli` builds standalone, `@tailwindcss/webpack` (4.2+) plugs into webpack, and `@tailwindcss/postcss` remains for toolchains such as Next.js and Angular that already run PostCSS. Whichever you choose, `postcss-import` and `autoprefixer` are no longer needed, because v4 resolves imports and adds vendor prefixes itself.

#### Q13. How do you implement fluid typography without media queries in Tailwind?

By combining CSS `clamp()` inside arbitrary values: `text-[clamp(1rem,2.5vw+0.5rem,2.5rem)]`. This smoothly scales font size between a minimum of 16px and a maximum of 40px based on active viewport width without sudden breakpoint jumps.

#### Q14. How does Tailwind handle print stylesheets?

Tailwind provides the `print:` variant (`print:hidden`, `print:text-black`, `print:bg-white`), which emits CSS wrapped in `@media print { ... }` to guarantee high-fidelity printed documents and PDF exports.

#### Q15. What is the optimal class ordering convention in Tailwind CSS?

Use the official `prettier-plugin-tailwindcss`. It sorts classes in the same order Tailwind emits their rules: classes from earlier layers first, then utilities grouped by the CSS property they affect (layout and positioning, then box model and spacing, then typography, then visual effects), and variant classes such as `hover:` and `md:` after the base utilities they modify. Custom classes that Tailwind does not know go first. The point is not aesthetics: a deterministic order makes diffs show real changes and makes duplicate or conflicting utilities easy to spot.

#### Q16. How do you build a gradient text heading in Tailwind?

Combine a gradient background, clipping to the text, and transparent text. In v4 the gradient utilities are `bg-linear-to-*` (the v3 name `bg-gradient-to-*` still compiles), and `bg-radial` and `bg-conic` are available too:

```html
<h1 class="bg-linear-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-5xl font-extrabold text-transparent">
  Next-Gen Infrastructure
</h1>
```

#### Q17. What does `isolation: isolate` (`isolate` utility) do in CSS/Tailwind?

It creates a new stacking context without requiring `position: relative` and `z-index`. This ensures child elements with negative z-indexes or overlapping pseudo-elements do not paint behind other sibling cards on the page.

#### Q18. How do you handle smooth scrolling across an entire application?

Add `scroll-smooth` to the `<html>` root tag: `<html class="scroll-smooth">`. In CSS, this compiles to `html { scroll-behavior: smooth; }`.

#### Q19. What is the purpose of `will-change-transform` and when should it be avoided?

It informs the browser compositor ahead of time to allocate a GPU layer for the element (`will-change: transform;`), avoiding frame drops during rapid animations. However, using it on dozens of elements consumes excessive GPU video RAM (VRAM) and degrades battery life.

#### Q20. How does Tailwind achieve zero-runtime CSS in React Server Components (RSC)?

Because Tailwind compiles all classes into a static CSS stylesheet at build time, there is zero JavaScript runtime overhead. Unlike CSS-in-JS libraries (Styled Components, Emotion) that require client-side React Context injection and runtime CSS parsing, Tailwind is compatible with React Server Components.

### 7.3 Architecture & Design (Q21-Q30)

#### Q21. How do you style the browser scrollbar using Tailwind utilities?

From 4.3 there are first-class utilities: `scrollbar-thin`, `scrollbar-none`, `scrollbar-thumb-slate-700`, `scrollbar-track-transparent` and `scrollbar-gutter-stable`. They map to the standard `scrollbar-width`, `scrollbar-color` and `scrollbar-gutter` properties. Before 4.3, use arbitrary properties: `[scrollbar-width:thin] [scrollbar-color:var(--color-slate-700)_transparent]`. WebKit-only `::-webkit-scrollbar` pseudo-elements are no longer needed in current Chromium and Safari.

#### Q22. What is the difference between `sr-only` and `hidden`?

`hidden` applies `display: none;`, which completely removes the element from both the visual screen and the accessibility tree (screen readers cannot announce it). `sr-only` visually hides the element via `position: absolute; width: 1px; clip: rect(0,0,0,0);`, keeping it fully readable by screen readers for accessibility compliance.

#### Q23. How do you enforce strict design tokens and disallow arbitrary values in Tailwind?

Remove the defaults you do not want in `@theme`: `--color-*: initial;` deletes the whole default palette, after which only your own colour tokens compile. Do the same for other namespaces (`--spacing-*`, `--radius-*`). Arbitrary values cannot be switched off in the compiler, so enforce that rule in review or with a linter that flags bracket syntax, and add a build-output test that fails when an off-scale value appears.

#### Q24. What is the utility `accent-indigo-500` used for?

It styles the native accent color of browser form controls (checkboxes, radio buttons, and range sliders) to match the brand palette (`accent-color: #6366f1;`).

#### Q25. How do you implement custom drop shadows with colored glow effects?

By configuring colored shadow utilities or using arbitrary box-shadow: `shadow-[0_0_25px_rgba(99,102,241,0.35)]` or combining `shadow-xl shadow-indigo-500/20`.

#### Q26. How does Tailwind handle RTL (Right-to-Left) languages?

Tailwind provides logical property utilities like `ms-4` (margin-inline-start) and `me-4` (margin-inline-end), `ps-4` (padding-inline-start), block-direction versions such as `pbs-4` and `mbe-2` (4.2+), and the `rtl:` and `ltr:` variant prefixes (`rtl:text-right ltr:text-left`).

#### Q27. What is the purpose of `pointer-events-none`?

It makes an element transparent to mouse and touch clicks (`pointer-events: none;`), allowing user clicks to pass through overlay elements (such as decorative icons inside an input field) to the underlying elements.

#### Q28. How do you style placeholder text in inputs?

Use the `placeholder:` pseudo-element variant: `placeholder:text-slate-500 placeholder:italic`.

#### Q29. What does the `space-y-4` utility do and what are its caveats?

`space-y-4` adds vertical margin between direct children. In v4 the selector is `:where(.space-y-4 > :not(:last-child))` and it sets block-end margin (v3 used `> :not([hidden]) ~ :not([hidden])` with top margin). Caveats: it misbehaves when children are reordered with `order-*` or rendered with `flex-col-reverse`, it puts margin on children that you may also be styling, and it does not apply to inline elements. `flex flex-col gap-4` has none of these problems and is the preferred choice.

#### Q30. How do you implement an aspect ratio for embedded videos?

Use `aspect-video` (`aspect-ratio: 16 / 9;`), ensuring embedded iframes retain proper proportions across all viewport dimensions without JavaScript resize listeners.

### 7.4 Scenario & Debugging Questions (Q31-Q50)

#### Q31. How do you style selected text highlighting?

Use the `selection:` variant: `selection:bg-indigo-500 selection:text-white`.

#### Q32. What is the `content-['']` utility?

When creating custom pseudo-elements using `before:` or `after:`, CSS requires a `content` property before the pseudo-element will render. `before:content-[''] before:block` satisfies this rule.

#### Q33. How do you create an indeterminate progress bar in Tailwind?

Use an infinite CSS keyframe animation with `animate-pulse` or a custom translation keyframe: `animate-[shimmer_2s_infinite]` with a matching `@keyframes shimmer` in your CSS (or a `--animate-shimmer` token in `@theme`). Wrap it in `motion-safe:` for users who prefer reduced motion.

#### Q34. How do you style the first letter of a paragraph (drop-cap)?

Use the `first-letter:` pseudo-element variant: `first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-2`.

#### Q35. What is the difference between `min-h-screen` and `min-h-dvh`?

`min-h-screen` uses `100vh`, which does not account for the collapsible address bar on mobile browsers (Safari/Chrome), causing content overflow. `min-h-dvh` uses Dynamic Viewport Units (`100dvh`), perfectly tracking the visible viewport as mobile toolbars expand or collapse.

#### Q36. How do you implement glassmorphism in Tailwind?

Combine translucent background color with backdrop filter blur: `bg-slate-900/60 backdrop-blur-md border border-slate-800/80 shadow-xl`. Check text contrast against the busiest content that can scroll behind the panel, and provide a more opaque fallback with `supports-[backdrop-filter:blur(0)]:` or `contrast-more:bg-slate-900`.

#### Q37. How do you create a full-bleed layout section inside a centered container?

Make the section the full viewport width and pull it back to the left edge of the screen: `relative left-1/2 w-screen -translate-x-1/2`. Watch for a horizontal scrollbar on Windows, where `100vw` includes the vertical scrollbar; `overflow-x-clip` on `body` hides it. A cleaner approach in a grid layout is a three-track grid such as `grid-cols-[1fr_min(65ch,100%)_1fr]`, with content in the middle track and full-bleed children spanning `col-span-full`.

#### Q38. What does `break-inside-avoid` do in multi-column layouts?

Prevents an item in a Masonry column layout (`columns-3`) from splitting across column boundaries: `break-inside-avoid mb-4`.

#### Q39. How do you prevent image drag and selection?

Add `draggable="false"` to the `<img>` and `select-none` to prevent selection. `pointer-events-none` also blocks dragging, but it disables clicks and the context menu too, so use it only on purely decorative images.

#### Q40. What is the difference between `divide-y` and `border-b` on table rows?

`divide-y` adds borders between children elements automatically, eliminating the need to manually add `border-b` and remove it from the `:last-child`.

#### Q41. How do you implement accessible focus rings that only trigger on keyboard navigation?

Use `focus-visible:` instead of `focus:`. Browsers apply `:focus-visible` on keyboard navigation and on text inputs, but not on mouse clicks on buttons. For example `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500`. Do not remove the default outline with `outline-none` unless you replace it: if you only want to hide it in normal mode, `outline-hidden` keeps an outline in forced-colours mode.

#### Q42. How do you create a sticky header that sticks within its scroll container?

Make the scroll container the element with `overflow-y-auto`, make sure no element between it and the header has `overflow: hidden`, and apply `sticky top-0 z-10 bg-slate-900` to the header.

#### Q43. How do you conditionally style elements based on dark mode without JavaScript?

Use the `dark:` prefix: `bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100`. By default `dark:` compiles to `@media (prefers-color-scheme: dark)`, so it follows the operating system with no JavaScript. JavaScript is only needed when users can override the system setting, which uses `@custom-variant dark (&:where(.dark, .dark *));` plus a small script (Stage 4.1).

#### Q44. How do you style marker bullets in lists?

Use the `marker:` variant: `marker:text-indigo-500 list-disc list-inside`.

#### Q45. What does the `hyphens-auto` utility do?

Enables CSS automatic text hyphenation for justified columns (`hyphens: auto;`), requiring the `lang` attribute on the HTML document.

#### Q46. How do you center an element vertically and horizontally in one class?

In Grid: `grid place-items-center`. In Flexbox: `flex items-center justify-center`.

#### Q47. What does `tabular-nums` do in font styling?

Sets `font-variant-numeric: tabular-nums;`, giving all numbers identical character width so columns of numbers align vertically without jittering during live count increments.

#### Q48. How do you animate an element only on hover using Tailwind?

`transition-transform duration-200 hover:-translate-y-1`.

#### Q49. What is the difference between `inset-0` and `w-full h-full` on an absolute element?

`inset-0` applies `top: 0; right: 0; bottom: 0; left: 0;`, which pins all 4 edges to the parent positioning context even if the parent dimensions change dynamically.

#### Q50. Why is Tailwind CSS favored by modern engineering teams over CSS Modules or Sass?

Teams pick Tailwind for a few concrete reasons: tokens are enforced through a finite set of classes, the stylesheet stops growing with the codebase, utilities never fight on specificity, there is no runtime cost (it suits server components and static rendering), and styles live next to the markup they affect, so deleting a component deletes its styles. The costs are real too: long class attributes, a vocabulary to learn, and the need for component extraction to avoid repetition. CSS Modules or Sass remain good choices for teams that want classic stylesheets and are disciplined about removing dead CSS.

### 7.5 Staff Cheatsheet

| Need | Tailwind CSS answer | Gotcha |
| --- | --- | --- |
| Row layout | `flex items-center justify-between gap-4` | Add `min-w-0` to children that must shrink. |
| Grid with subgrid rows | `grid md:grid-rows-[auto_1fr_auto]` on the parent, `row-span-3 grid grid-rows-subgrid` on each card | The parent must define the rows the cards share. |
| Parent hover | `group` + `group-hover:translate-x-1` | Compiles to `:is(:where(.group):hover *)` inside `@media (hover: hover)`. |
| Sibling state | `peer` + `peer-checked:border-indigo-500` | The `peer` must come first: `:is(:where(.peer):checked ~ *)`. |
| Parent reacts to child | `has-checked:bg-brand-50` | Native `:has()`; keep it off `body`. |
| Blurred glass | `bg-slate-900/80 backdrop-blur-md` | `backdrop-blur-md` is 12px; needs content behind it. |
| Container query | `@container` on the parent, `@md:flex-row` on the child | `@md` is 28rem of *container* width, not the viewport `md` (48rem). |
| One-off container threshold | `@min-[400px]:grid-cols-2` | Needs an ancestor with `@container`. |
| Truncate one line | `truncate` | Inside flex, the item also needs `min-w-0`. |
| Clamp lines | `line-clamp-2` | Sets `overflow: hidden`; do not combine with `truncate`. |
| Runtime colour | `bg-(--team-colour)` | `bg-[--team-colour]` is the v3 form and is invalid in v4. |
| Safelist | `@source inline("{bg,text}-status-{ok,warn,fail}")` | Brace expansion; available from 4.1. |
| Remove default palette | `@theme { --color-*: initial; ... }` | Put the reset before your own tokens. |
| Important | `p-0!` | The `!p-0` prefix form is deprecated in v4. |
| Class-based dark mode | `@custom-variant dark (&:where(.dark, .dark *));` | Set the class in an inline `<head>` script to avoid a flash. |
| Focus ring | `focus-visible:outline-2 focus-visible:outline-offset-2` | Outlines survive forced-colours mode; rings do not. |

[Back to top ⤴️](#-table-of-contents)

---

## 🧪 Example Projects

| Project | Builds on | What you practise | Stretch goal |
| --- | --- | --- | --- |
| [Starter project](./site/) (in this repo) | [Stage 1](#1-stage-1-utility-first-foundations--the-v4-toolchain), [Stage 2](#2-stage-2-core-utilities-layout--responsive-design), [Stage 3](#3-stage-3-variants-states--container-queries) | CLI build, `@theme`, `@source`, `@utility`, responsive shell, subgrid, `group`/`peer`/`has`, container queries, build-output tests | Add a fourth page and a test that fails if it is not scanned |
| Marketing landing page | [2.2](#22-typography), [2.6](#26-responsive-design-mobile-first-breakpoints), [2.8](#28-subgrid-and-aspect-ratio) | Fluid type with `clamp()`, hero media with `aspect-*`, pricing cards on subgrid | Score 100 for CLS in Lighthouse on a throttled phone profile |
| Admin dashboard shell | [2.7](#27-css-grid-and-application-shells), [2.9](#29-positioning-stacking-and-overflow), [M1](#m1-masterclass-production-ui-component-gallery) | Grid shell with a collapsible sidebar, sticky header, scrollable data table | Make the sidebar a named container and adapt nav items with `@md/sidebar:` |
| Accessible form kit | [3.2](#32-interactive-pseudo-classes-hover-focus-focus-visible-active-disabled), [3.4](#34-sibling-state-with-peer), [3.8](#38-pseudo-elements-before-after-placeholder-file-marker-selection) | Floating labels, `user-invalid:` errors, custom checkboxes and switches that keep native inputs | Pass keyboard-only and screen-reader walkthroughs on every control |
| Themeable component library | [1.7](#17-the-theme-design-tokens-as-css-variables), [4.1](#41-theme-switching-system-preference-vs-a-manual-toggle), [5.2](#52-building-variant-apis-with-class-variance-authority-cva) | Semantic tokens, class-based dark mode, CVA variants, `cn()` merging | Ship a second brand by swapping one token file |
| Documentation site with prose | [3.10](#310-child-and-descendant-variants--and-), [3.9](#39-media-and-feature-variants) | Long-form content styling, print styles, reduced motion | Add a `print:` stylesheet that produces a clean PDF |
| Card component that adapts anywhere | [3.7](#37-container-queries) | Container queries, named containers, `cqi` units | Use the same card in a sidebar, a modal and a full-width grid with no props |
| v3 to v4 migration | [V.4](#v4-migration-guide-34--43), [V.5](#v5-deprecations--breaking-changes) | `@tailwindcss/upgrade`, renamed utilities, `@config` bridging | Remove `tailwind.config.js` entirely and diff the generated CSS before and after |

## 📝 Cheat Sheets

### CLI / Commands

```bash
# Install for the standalone CLI
npm install -D tailwindcss @tailwindcss/cli

# Build once, watch, and minify
npx tailwindcss -i ./src/app.css -o ./site/assets/app.css
npx tailwindcss -i ./src/app.css -o ./site/assets/app.css --watch
npx tailwindcss -i ./src/app.css -o ./site/assets/app.css --minify

# Write a source map next to the output
npx tailwindcss -i ./src/app.css -o ./dist/app.css --map

# Integrations
npm install -D tailwindcss @tailwindcss/vite        # Vite
npm install -D tailwindcss @tailwindcss/postcss     # PostCSS (Next.js, Angular)
npm install -D tailwindcss @tailwindcss/webpack     # webpack (4.2+)

# Upgrade a v3 project (Node 20+, clean git tree)
npx @tailwindcss/upgrade

# Print classes in their canonical v4 spelling (useful after a migration)
npx tailwindcss canonicalize "bg-gradient-to-r !p-0"

# Official plugins
npm install -D @tailwindcss/typography @tailwindcss/forms

# This repository
npm ci          # install exact versions from package-lock.json
npm run dev     # rebuild on save
npm run build   # production CSS
npm test        # build + assertions on the output
docker build -t learn-tailwindcss . && docker run --rm -p 8080:8080 learn-tailwindcss
curl -fsS http://localhost:8080/health
```

### CSS Directives Quick Reference

| Task | Code |
| --- | --- |
| Load Tailwind | `@import "tailwindcss";` |
| Turn off automatic sources | `@import "tailwindcss" source(none);` |
| Add a scan root | `@source "../site";` |
| Exclude a path (4.1+) | `@source not "../site/legacy";` |
| Safelist (4.1+) | `@source inline("{hover:,}bg-brand-{500,600}");` |
| Add a token | `@theme { --color-brand-600: oklch(0.55 0.21 265); }` |
| Remove a namespace | `@theme { --color-*: initial; }` |
| Emit all tokens even if unused | `@theme static { ... }` |
| Custom utility | `@utility surface { border-radius: var(--radius-2xl); }` |
| Custom variant | `@custom-variant dark (&:where(.dark, .dark *));` |
| Use a variant in CSS | `.card { @variant dark { background: black; } }` |
| Reuse utilities in CSS | `h1 { @apply text-3xl font-bold; }` |
| Load a JS plugin | `@plugin "@tailwindcss/typography";` |
| Load a v3 config | `@config "../tailwind.config.js";` |
| Read a token in CSS | `var(--color-brand-600)` or `--theme(--color-brand-600)` |
| Spacing in CSS | `--spacing(4)` inside `calc()` or a declaration |

### Class Syntax Quick Reference

| Task | Code |
| --- | --- |
| Opacity modifier | `bg-black/50`, `text-brand-600/80` |
| Line-height modifier | `text-sm/6`, `text-lg/relaxed` |
| Arbitrary value | `w-[37rem]`, `grid-cols-[16rem_1fr]` |
| CSS variable | `bg-(--brand)`, `w-(--sidebar)` |
| Type hint | `text-(length:--size)` |
| Arbitrary property | `[mask-type:luminance]` |
| Arbitrary variant | `[&>li]:py-2`, `[@supports(display:grid)]:grid` |
| Negative value | `-mt-4`, `-translate-x-1/2` |
| Important | `p-0!` |
| Range breakpoint | `md:max-xl:block`, `max-md:hidden`, `min-[900px]:grid` |
| Named group / peer | `group/item` + `group-hover/item:visible`, `peer/email` + `peer-invalid/email:block` |
| Container | `@container`, `@md:flex-row`, `@container/sidebar`, `@md/sidebar:flex` |

## 📚 Resources

- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Installation guides for each framework](https://tailwindcss.com/docs/installation)
- [Upgrade guide (v3 to v4)](https://tailwindcss.com/docs/upgrade-guide)
- [Theme variables reference](https://tailwindcss.com/docs/theme)
- [Tailwind CSS blog (release announcements)](https://tailwindcss.com/blog)
- [Tailwind CSS releases and changelog](https://github.com/tailwindlabs/tailwindcss/releases)
- [Tailwind CSS source repository](https://github.com/tailwindlabs/tailwindcss)
- [prettier-plugin-tailwindcss](https://github.com/tailwindlabs/prettier-plugin-tailwindcss)
- [@tailwindcss/typography](https://github.com/tailwindlabs/tailwindcss-typography)

## 🤝 Contributing

Contributions are welcome. Read the [contributing guide](https://github.com/TheLearningHubOrg/.github/blob/main/CONTRIBUTING.md) and the [code of conduct](https://github.com/TheLearningHubOrg/.github/blob/main/CODE_OF_CONDUCT.md) before you open a pull request. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), which drive the automated changelog.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com) and its maintainers
- [Lightning CSS](https://lightningcss.dev), which optimises Tailwind's output
- [nginx](https://nginx.org) and the [nginx-unprivileged image](https://github.com/nginx/docker-nginx-unprivileged), which serve the starter project
- [Node.js](https://nodejs.org), whose built-in test runner checks the build output

## 🌐 Connect with me

- [Twitter](https://twitter.com/manthan_ank)
- [LinkedIn](https://www.linkedin.com/in/manthanank)
- [Facebook](https://www.facebook.com/manthanank/)
- [Instagram](https://www.instagram.com/manthan_ank/)
- [YouTube](https://www.youtube.com/@manthanank)
- [GitHub](https://github.com/manthanank)

## ☕ Support

If you like this learning repository and find it useful, consider buying me a coffee or sponsoring me through GitHub Sponsors. Your support helps me keep these guides up to date. Thank you!

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-donate-FFDD00?logo=buymeacoffee&logoColor=000)](https://www.buymeacoffee.com/manthanank)

[![Sponsor Me](https://img.shields.io/badge/Sponsor-GitHub-green?logo=github)](https://github.com/sponsors/manthanank)

---

Show your support by 🌟 the repository.
