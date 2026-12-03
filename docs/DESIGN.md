# Design System — Oyama142857 Website

## 1. Purpose and scope

This document is the canonical visual and interaction specification for this website. AI agents and contributors MUST consult it before adding or changing pages, components, styles, or interactions.

The goal is not to make every page identical. The goal is to make every page feel like part of the same website.

When a rule here conflicts with an explicit user requirement, functional correctness, or accessibility, follow the priority order in **AI agent workflow** and document any intentional exception.

## 2. Design identity

### 2.1 Core concept

The visual identity combines **mountains, water, nature, and technology**. It should feel calm, thoughtful, readable, and quietly capable.

The site should not resemble a generic SaaS dashboard, template landing page, or corporate product site.

### 2.2 Principles

1. Clarity takes priority over decoration.
2. Whitespace establishes hierarchy; do not fill every empty area.
3. Typography must remain comfortable for Japanese text.
4. Green is the primary accent; blue is secondary.
5. Motion is restrained and must never block access to content.
6. Shared elements should behave consistently across pages.
7. Prefer native HTML and browser behavior over unnecessary JavaScript.
8. Preserve the existing visual identity when adding new functionality.

## 3. Design tokens

The values below are grounded in the existing `styles.css`. Keep shared values centralized as CSS custom properties.

### 3.1 Color palette

| Token | Current value | Intended use |
|---|---|---|
| `--paper` | `#f5f8f5` | Main page background |
| `--white` | `#fff` | White surfaces and foregrounds |
| `--ink` | `#20352d` | Primary text |
| `--muted` | `#687b72` | Secondary text |
| `--green` | `#267455` | Primary accent and actions |
| `--green-deep` | `#174c3a` | Strong green emphasis |
| `--green-soft` | `#dce9df` | Soft green surfaces |
| `--blue` | `#3988a8` | Secondary accent and focus |
| `--blue-soft` | `#d8eaf0` | Soft blue surfaces |
| `--page` | `1160px` | Maximum content width |

Use existing tokens before introducing new colors. Add semantic colors (such as error or warning) only when a real interface state requires them; define them centrally and check contrast.

Do not use color alone to communicate meaning.

### 3.2 Typography

- Primary typeface: `Noto Sans JP`.
- Preserve the existing Japanese-capable system fallbacks.
- Use a clear hierarchy rather than many unrelated font sizes.
- Keep body text readable and line lengths moderate.
- Let Japanese text wrap naturally; avoid forced line breaks except where editorially intentional.
- Avoid decorative typefaces for functional UI.

The current body line-height is approximately `1.9`. Do not compress paragraph text without a readability reason.

### 3.3 Layout and spacing

- Maximum content width: `1160px` via `--page`.
- Center page content using the shared `.shell` pattern.
- Keep horizontal padding appropriate to the viewport.
- Use a consistent spacing scale for new components instead of scattering arbitrary values.
- Avoid excessively wide paragraphs, dense layouts, and content touching viewport edges.
- Keep common header, navigation, and footer alignment consistent.

The current `700px` media query is a project reference, not a mandatory breakpoint for every component. Choose breakpoints based on content fit.

## 4. Page structure and semantics

Prefer semantic landmarks:

- `header` for the site header
- `nav` with an accessible label for navigation
- `main` for the page's primary content
- `section` for thematic groups
- `article` for independently meaningful entries
- `footer` for site-wide closing content

Use one clear page-level `h1` and maintain a logical heading order. Do not select heading elements solely for their default visual size.

Every page should provide a keyboard-accessible skip link to the main content.

## 5. Components and interaction states

### 5.1 Navigation

- Keep navigation placement and visual language consistent across pages.
- Clearly indicate the current page or section using both styling and appropriate ARIA state.
- All navigation must work with a keyboard and touch input.
- Do not rely on hover alone to reveal essential navigation.
- On narrow screens, preserve access to every destination without horizontal overflow.

### 5.2 Links and buttons

- Interactive elements must look interactive; static text must not look like a control.
- Provide visible hover, focus, and (where applicable) active states.
- Use `:focus-visible` without removing keyboard focus indication.
- Keep labels concise and understandable.
- External links opening a new tab must use safe `rel` attributes and communicate their destination where useful.

### 5.3 Cards and lists

- Use cards only when they improve grouping or scanning.
- Prefer simple list rows for editorial content when a card container adds no value.
- Keep separators, spacing, and interaction feedback subtle.
- Avoid deeply nested cards, excessive borders, and heavy shadows.

### 5.4 Forms

- Associate every input with a visible label.
- Do not use placeholder text as the only label.
- Provide understandable validation and error feedback.
- Ensure keyboard operation and accessible status announcements where needed.

## 6. Responsive design

Every page must work on desktop, tablet, and mobile.

Requirements:

- No unintended horizontal overflow.
- No fixed-width element wider than its available space.
- Text remains readable and wraps naturally.
- Navigation remains usable at narrow widths.
- Touch targets have adequate size and spacing.
- Layout adapts structurally rather than merely shrinking desktop content.
- Images preserve their intended aspect ratio and do not cause avoidable layout shifts.

When changing layout, inspect at least a wide desktop, medium tablet, and narrow mobile viewport. Test the narrowest layout that the content is expected to support.

## 7. Accessibility

Accessibility is a design requirement, not a later enhancement.

- All functionality must be keyboard-operable.
- Maintain visible focus indicators.
- Use semantic HTML and accessible names.
- Provide meaningful alternative text for informative images; use empty alt text for decorative images.
- Maintain sufficient text and control contrast.
- Do not communicate state through color alone.
- Respect browser zoom and text resizing.
- Ensure content remains available when JavaScript or optional animation features are unavailable.
- Respect `prefers-reduced-motion: reduce`.

## 8. Motion

Motion should reinforce hierarchy or explain a change, not attract attention for its own sake.

Acceptable examples:

- Subtle hover transitions
- Gentle reveal effects
- Small navigation feedback
- Restrained landscape movement

Avoid:

- Continuous distracting animation
- Large unexpected movement
- Excessive parallax
- Animation that delays content access
- Motion that ignores reduced-motion preferences

Use efficient animation techniques. Avoid unnecessary layout work in scroll handlers; use `requestAnimationFrame` when a visual update genuinely follows scrolling.

## 9. Images and visual assets

- Prefer imagery and illustration consistent with mountains, water, and the natural palette.
- Keep decorative imagery subordinate to content.
- Preserve aspect ratios and reserve layout space where practical.
- Use meaningful alt text for informative assets and empty alt text for decorative assets.
- Do not replace existing assets merely for variety.
- Avoid unrelated stock imagery and generic decorative patterns.

## 10. CSS and JavaScript architecture

### CSS

- Keep shared colors, widths, and other design values in custom properties.
- Reuse existing components and selectors where appropriate.
- Keep selector specificity manageable.
- Avoid broad overrides and unnecessary `!important`.
- Before changing a shared selector, identify every page that uses it.
- Avoid duplicating the same token or component rule across stylesheets.

### JavaScript

- Use JavaScript for behavior, not to compensate for missing semantic HTML or basic CSS.
- Prefer native browser capabilities.
- Keep interaction logic small and understandable.
- Avoid dependencies unless they provide clear value.
- Handle unsupported browser features gracefully.
- Preserve core content and navigation if optional effects fail.
- Consider performance and reduced-motion preferences for scroll-related behavior.

## 11. Anti-patterns

Avoid unless a specific requirement justifies the choice:

- Arbitrary or unrelated color palettes
- Excessive gradients, shadows, or glass effects
- Generic SaaS dashboard styling
- Inconsistent typography and spacing
- Unnecessary decorative containers
- Hover-only functionality
- Unlabeled inputs
- Invisible keyboard focus
- Unexpected layout shifts
- Excessive or uninterruptible motion
- Duplicated design tokens
- Broad CSS overrides
- Unnecessary dependencies
- Unrelated refactoring
- Replacing existing behavior without understanding its purpose

## 12. AI agent workflow

### Before implementation

1. Inspect the relevant HTML, CSS, and JavaScript.
2. Identify shared selectors, tokens, and behavior.
3. Check how the target change affects every page using shared code.
4. Identify accessibility and responsive requirements before coding.

### During implementation

- Follow this document and explicit user requirements.
- Reuse existing tokens and visual patterns.
- Make focused changes; avoid unrelated refactoring.
- Preserve existing content, links, and behavior unless a change is required.
- Do not introduce dependencies without explaining their value.

### After implementation

Check:

- Desktop, tablet, and narrow mobile layouts
- Keyboard navigation and visible focus
- Current-page/current-section indication
- Link destinations and external-link behavior
- Reduced-motion behavior
- Console errors and broken assets
- Regressions on every page affected by shared CSS or JavaScript

Do not claim a browser or visual test was performed unless it was actually run.

### Conflict priority

Resolve conflicts in this order:

1. Explicit user requirements
2. Functional correctness and security
3. Accessibility
4. Existing project architecture and behavior
5. This design specification
6. Individual implementation preference

If a conflict cannot be resolved safely, explain it instead of silently choosing.

## 13. Maintaining this document

When the design system changes, update this document and the implementation together. Keep token values and documented behavior aligned with the actual source. An intentional exception should be documented near the relevant rule or implementation.

## 14. Guiding principle

**Mountains, water, nature, and technology — expressed through a calm, readable, consistent interface.**
