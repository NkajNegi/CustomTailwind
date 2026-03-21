Achai-body
for body tag makes background dark with cutting chai theme means the website does not has full width like mintlify it has a centered width

Achai-nav

Achai-card
makes responsive commonly used cards for e commerce or any other thing like peragraphs images videos etc

Achai-form
creates a form with dark golden theme

Achai-animationGlow
creates a poping effect one time

Achai-animationShine
creates a animatino effect of shining can use upone text div cards any thing

Achai-animationDisco (workes on text)
makes raindow color changing effect

Achai-h1
creates a h1 likeheadding in dark golden color that mathese our chai theme

Achai-btn(yet to fix)
a chai btn has hower effect click effect and the color is same dark golden

Achai-cursor
creates a custom cursor

Here is the complete inventory of everything built into the custom runtime CSS engine, from the foundational components to the advanced Just-In-Time (JIT) Regular Expression compiler.

### 1. Dynamic JIT Utilities (The Regex Engine)

These classes are calculated on the fly, allowing for any numeric or string value to be passed without needing a hardcoded dictionary entry.

- **Directional Spacing:** _ Padding: `chai-p-_`, `chai-pt-_`(top),`chai-pr-_`(right),`chai-pb-_`(bottom),`chai-pl-_` (left).
  - Margin: `chai-m-*`, `chai-mt-*` (top), `chai-mr-*` (right), `chai-mb-*` (bottom), `chai-ml-*` (left).
  - _Smart Units:_ Automatically detects if the value needs `px` or if it already has a unit like `rem`.
- **Colors & Typography:**
  - Backgrounds: `chai-bg-*` (accepts standard colors or hex codes like `chai-bg-[#121212]`).
  - Text Colors: `chai-text-*`.
  - Text Alignment: `chai-text-center`, `chai-text-left`, `chai-text-right`, `chai-text-justify`.
- **Borders & Radius:**
  - Borders: `chai-border-*` (applies a solid border using the engine's dynamic variable `--border-color`).
  - Rounding: `chai-rounded-*`.
- **Display & Layout:**
  - Basic Display: `chai-flex`, `chai-block`, `chai-grid`, `chai-inline-block`.
- **CSS Grid System:**
  - Columns: `chai-grid-cols-*` (creates equal-width columns dynamically).
  - Spanning: `chai-col-span-*` (allows an item to take up multiple columns).
  - Gaps: `chai-gap-*`, `chai-gap-x-*` (column gap), `chai-gap-y-*` (row gap).

### 2. Pre-Built UI Components & Layout Wrappers

These are the heavily styled, complex elements managed by the `dictionary.js` and dedicated component builder modules.

- **Wrappers:**
  - `Achai-body`: Sets the global theme, font, and removes default browser margins.
  - `Achai-container`: A centered, boxed layout wrapper constrained to a 1200px max-width (the Mintlify/ChaiCode style).
- **UI Elements:**
  - `Achai-card`: A fully responsive Flexbox card that maintains its structure even when empty, handling custom images and text alignment automatically.
  - `Achai-h1`: A styled heading matching the framework's typography.
  - `Achai-btn`: A standardized button with hover and active click-state animations.
  - `Achai-cursor`: Replaces the default mouse pointer with a custom image (the `paw.png`).
- **Complex Auto-Building Modules:**
  - `Achai-nav`: A sticky, full-width glassmorphism navigation bar that automatically wraps custom links and generates a functional mobile hamburger dropdown menu.
  - `Achai-form`: Scans for empty form tags and automatically injects a fully styled, scrollable user input layout.
  - `Achai-theme-switch`: An automated orange toggle switch that controls the global Light/Dark mode state.

### 3. Animation Classes

Custom `@keyframes` injected directly into the document head for complex motion.

- `Achai-animationPop`: A quick, spring-like scale effect.
- `Achai-animationDisco`: A continuous loop cycling through rainbow text colors.
- `Achai-animationGlow`: A pulsating brightness filter with a drop-shadow.
- `Achai-animationShine`: A pure CSS pseudo-element that sweeps an angled, glassy beam of light across a container when hovered.

### 4. Core System Mechanics

- **CSS Variable Theming:** The engine defines global root variables (`--bg-main`, `--bg-card`, `--accent`, etc.) that instantly swap their color hex codes when the `Achai-lightmode` class is applied to the body.
- **Hybrid Injection:** Uses `element.style` for dynamic utility values while injecting `<style>` blocks into the `<head>` to support advanced CSS features like `:hover` and `::before`.
- **DOM Cleanup:** The JIT Regex parser automatically removes the utility classes from the HTML after calculating and applying the inline styles to keep the DOM clean.

## 🍵 ChaiTailwind Dynamic Utility Documentation

The ChaiTailwind JIT engine parses class names on the fly, calculating and injecting inline styles directly into the DOM.

### Syntax Engine Rules

- **Prefix:** All dynamic utilities must start with `chai-`.
- **Smart Units:** If you pass a pure number (e.g., `chai-p-20`), the engine automatically appends `px`. If you pass a string with units (e.g., `chai-p-2rem` or `chai-bg-#ff0000`), the engine applies it exactly as written.

---

### 1. Spacing (Margin & Padding)

Control the padding and margin of elements using directional modifiers.

| Class Pattern    | CSS Property Applied | Example       | Result           |
| :--------------- | :------------------- | :------------ | :--------------- |
| `chai-p-{value}` | `padding`            | `chai-p-10`   | `padding: 10px;` |
| `chai-m-{value}` | `margin`             | `chai-m-2rem` | `margin: 2rem;`  |

**Directional Modifiers:**
Add a letter after `p` or `m` to target specific sides:

- **`t`** (Top): `chai-mt-20`
- **`r`** (Right): `chai-pr-15`
- **`b`** (Bottom): `chai-mb-5`
- **`l`** (Left): `chai-pl-10`
- **`x`** (X-Axis / Left & Right): `chai-mx-auto` (Perfect for centering divs!)
- **`y`** (Y-Axis / Top & Bottom): `chai-py-40`

---

### 2. Display & Positioning

Control how elements sit in the document flow.

- **Display Types:**
  - `chai-block`
  - `chai-flex`
  - `chai-grid`
  - `chai-inline-block`
  - `chai-hidden` (Applies `display: none;`)
- **Position Types:**
  - `chai-static`
  - `chai-relative`
  - `chai-absolute`
  - `chai-fixed`
  - `chai-sticky`
- **Coordinates & Z-Index:**
  - `chai-top-{value}`
  - `chai-right-{value}`
  - `chai-bottom-{value}`
  - `chai-left-{value}`
  - `chai-z-{value}` (e.g., `chai-z-50`)

---

### 3. Flexbox & Alignment

Control the alignment of items inside `chai-flex` containers.

**Justify Content (Horizontal Alignment):**

- `chai-justify-start`
- `chai-justify-end`
- `chai-justify-center`
- `chai-justify-between`
- `chai-justify-around`
- `chai-justify-evenly`

**Align Items (Vertical Alignment):**

- `chai-items-{value}` (e.g., `chai-items-center`, `chai-items-stretch`, `chai-items-start`)

---

### 4. CSS Grid System

Build complex 2D layouts instantly using `chai-grid`.

| Class Pattern             | CSS Property Applied                      | Example            |
| :------------------------ | :---------------------------------------- | :----------------- |
| `chai-grid-cols-{number}` | Generates equal-width columns.            | `chai-grid-cols-3` |
| `chai-col-span-{number}`  | Makes a child item span multiple columns. | `chai-col-span-2`  |
| `chai-gap-{value}`        | Gap between all rows and columns.         | `chai-gap-20`      |
| `chai-gap-x-{value}`      | Gap strictly between columns.             | `chai-gap-x-15`    |
| `chai-gap-y-{value}`      | Gap strictly between rows.                | `chai-gap-y-10`    |

---

### 5. Colors & Typography

Style text and background colors dynamically.

- **Background Color:** \* `chai-bg-{color}` (e.g., `chai-bg-red`, `chai-bg-#121212`, `chai-bg-transparent`)
- **Text Color:** \* `chai-text-{color}` (e.g., `chai-text-white`, `chai-text-#D4AF37`)
- **Text Alignment:** \* `chai-text-center`
  - `chai-text-left`
  - `chai-text-right`
  - `chai-text-justify`

---

### 6. Borders & Radius

Control the rounding and outlines of your elements.

- **Border Width:** \* `chai-border-{value}` (e.g., `chai-border-2` generates a solid border using your globally defined `--border-color`).
- **Border Radius:** \* `chai-rounded-{value}` (e.g., `chai-rounded-12`, `chai-rounded-50%`)

---

This documentation provides a comprehensive overview of your JIT compiler's capabilities. Would you like to create a similarly clean README section to document your pre-built components (like `Achai-card`, `Achai-nav`, and the animations) so your GitHub repository is 100% complete?
