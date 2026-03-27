# Resume Builder Design System & UI/UX Refinement Plan

## 1. Token Structure (Tokens Studio JSON)

This JSON structure is ready to be imported into Figma Tokens Studio. It defines the core primitive tokens and semantic tokens for both Light and Dark modes.

```json
{
  "global": {
    "color": {
      "ink": {
        "50": { "value": "#F8FAFC" },
        "100": { "value": "#F1F5F9" },
        "200": { "value": "#E2E8F0" },
        "300": { "value": "#CBD5E1" },
        "400": { "value": "#94A3B8" },
        "500": { "value": "#64748B" },
        "600": { "value": "#475569" },
        "700": { "value": "#334155" },
        "800": { "value": "#1E293B" },
        "900": { "value": "#0F172A" },
        "950": { "value": "#020617" }
      },
      "brand": {
        "50": { "value": "#EEF2FF" },
        "100": { "value": "#E0E7FF" },
        "500": { "value": "#6366F1" },
        "600": { "value": "#4F46E5" },
        "700": { "value": "#4338CA" },
        "900": { "value": "#312E81" }
      },
      "semantic": {
        "success": { "value": "#10B981" },
        "warning": { "value": "#F59E0B" },
        "error": { "value": "#EF4444" },
        "info": { "value": "#3B82F6" }
      }
    },
    "typography": {
      "fontFamily": {
        "sans": { "value": "Inter, system-ui, sans-serif" },
        "mono": { "value": "JetBrains Mono, monospace" }
      },
      "fontSize": {
        "xs": { "value": "12px" },
        "sm": { "value": "14px" },
        "base": { "value": "16px" },
        "lg": { "value": "18px" },
        "xl": { "value": "20px" },
        "2xl": { "value": "24px" },
        "3xl": { "value": "30px" }
      },
      "fontWeight": {
        "regular": { "value": "400" },
        "medium": { "value": "500" },
        "semibold": { "value": "600" },
        "bold": { "value": "700" }
      }
    },
    "spacing": {
      "1": { "value": "4px" },
      "2": { "value": "8px" },
      "3": { "value": "12px" },
      "4": { "value": "16px" },
      "6": { "value": "24px" },
      "8": { "value": "32px" },
      "12": { "value": "48px" },
      "16": { "value": "64px" }
    },
    "borderRadius": {
      "sm": { "value": "4px" },
      "md": { "value": "8px" },
      "lg": { "value": "12px" },
      "xl": { "value": "16px" },
      "full": { "value": "9999px" }
    }
  },
  "light": {
    "color": {
      "bg": {
        "primary": { "value": "{color.ink.50}" },
        "secondary": { "value": "{color.ink.100}" },
        "surface": { "value": "#FFFFFF" }
      },
      "text": {
        "primary": { "value": "{color.ink.900}" },
        "secondary": { "value": "{color.ink.500}" },
        "disabled": { "value": "{color.ink.300}" },
        "inverse": { "value": "#FFFFFF" }
      },
      "border": {
        "default": { "value": "{color.ink.200}" },
        "focus": { "value": "{color.brand.500}" }
      },
      "shadow": {
        "sm": { "value": "0 1px 2px 0 rgba(0, 0, 0, 0.05)" },
        "md": { "value": "0 4px 6px -1px rgba(0, 0, 0, 0.1)" },
        "lg": { "value": "0 10px 15px -3px rgba(0, 0, 0, 0.1)" },
        "glass": { "value": "0 8px 32px 0 rgba(31, 38, 135, 0.07)" }
      }
    }
  },
  "dark": {
    "color": {
      "bg": {
        "primary": { "value": "{color.ink.950}" },
        "secondary": { "value": "{color.ink.900}" },
        "surface": { "value": "{color.ink.800}" }
      },
      "text": {
        "primary": { "value": "{color.ink.50}" },
        "secondary": { "value": "{color.ink.400}" },
        "disabled": { "value": "{color.ink.600}" },
        "inverse": { "value": "{color.ink.950}" }
      },
      "border": {
        "default": { "value": "{color.ink.700}" },
        "focus": { "value": "{color.brand.500}" }
      },
      "shadow": {
        "sm": { "value": "0 1px 2px 0 rgba(0, 0, 0, 0.3)" },
        "md": { "value": "0 4px 6px -1px rgba(0, 0, 0, 0.4)" },
        "lg": { "value": "0 10px 15px -3px rgba(0, 0, 0, 0.4)" },
        "glass": { "value": "0 8px 32px 0 rgba(0, 0, 0, 0.3)" }
      }
    }
  }
}
```

## 2. Component Guidelines

Components should be strictly driven by the token system. Avoid hardcoded values.

### Buttons
- **Primary:** `bg-brand-600`, text `text-inverse`. Hover state: `bg-brand-700` with slight upward translation (`transform: translateY(-1px)`).
- **Secondary:** `bg-bg-surface`, border `border-default`, text `text-primary`. Hover state: `bg-bg-secondary`.
- **Ghost:** Transparent background, `text-secondary`. Hover state: `bg-bg-secondary`, `text-primary`.
- **Disabled:** `bg-ink-200` (Light) / `bg-ink-800` (Dark), `text-disabled`, `cursor-not-allowed`.
- **Sizing:** Use spacing tokens (e.g., Py: `padding-spacing-2`, Px: `padding-spacing-4`), Radius `borderRadius-md`.

### Inputs & TextAreas
- **Default State:** `bg-bg-surface`, `border-default`. Padding `spacing-3`. `borderRadius-md`.
- **Focus State:** `border-focus`, add an outer box-shadow ring (`ring-brand-500` with 20% opacity). Give visual feedback immediately.
- **Error State:** `border-error`, validation text in `text-error`.
- **Success State:** `border-success`, optionally an inline checkmark icon.

### Cards & Surfaces
- **Base Style:** `bg-bg-surface`, `borderRadius-lg`, `border-default`, `shadow-sm`.
- **Interactive Cards:** (e.g., Template Selection) Add `cursor-pointer`, hover state: `shadow-md`, `border-focus`.
- **Glassmorphism (Subtle):** Use for floating navigation or sticky headers: `bg-bg-surface` at 80% opacity, `backdrop-filter: blur(12px)`.

### Modals & Dialogs
- **Overlay:** `bg-ink-950` at 60% opacity with `backdrop-filter: blur(4px)`.
- **Container:** `bg-bg-surface`, `borderRadius-xl`, `shadow-lg`, padding `spacing-6`.

---

## 3. Before vs After UI Improvements

| Aspect | Before (Typical MVP) | After (Premium SaaS) |
| :--- | :--- | :--- |
| **Color Palette** | Basic hex codes, uncoordinated dark/light modes. | Tokenized, harmonic scales using Tokens Studio structure. |
| **Typography** | Default system fonts, inconsistent hierarchies. | Inter for UI, JetBrains Mono for code. Strict sizing scales. |
| **Form Usability** | Dense blocks of inputs, submit buttons at bottom. | Grouped fields, auto-save indicators, inline valid/error states. |
| **Clutter** | overwhelming menus, multiple primary actions. | Distinct primary action, ghost buttons for secondary actions. |
| **Feedback** | Full page reloads or jarring alerts. | Micro-interactions, subtle toast notifications, skeleton loaders. |
| **Shadows & Depth** | Flat or harsh box-shadows. | Multi-layered, soft shadows, subtle glassmorphism on floating elements. |

---

## 4. Layout Structure for Each Page

### 1. Dashboard
- **Layout:** Standard sidebar navigation + main content area.
- **Header:** Sticky top, subtle glassmorphic effect. Features user profile and a prominent "Create New Resume" CTA.
- **Content:**
  - **Welcome Section:** Large greeting, `text-2xl`, standard `spacing-4` margin.
  - **Recent Resumes:** Grid layout (CSS Grid). Cards with `shadow-sm`, showing a miniature preview of the resume, last edited timestamp, and a contextual menu (three dots) for actions (Edit, Duplicate, Delete).
  - **Analytics (if any):** Simple stat cards with soft backgrounds (e.g., `bg-brand-50`).

### 2. Resume Builder Editor
- **Layout:** 3-column split view.
  - **Left (20%):** Sidebar for section navigation (Personal Info, Experience, Education, Skills).
  - **Center (40%):** Form area. Scrollable independent of the preview.
  - **Right (40%):** Real-time preview pane. Sticky, scaling proportionately to fit viewport.
- **UX Refinements:**
  - **Forms:** Wrap sections in Cards. Add smooth accordion behaviors.
  - **Auto-save:** Subtle "Saved just now" text in the top right of the center pane (`text-xs`, `text-secondary`).
  - **Reordering:** Drag-and-drop handles on repeatable elements (e.g., working experience blocks).

### 3. Templates Page
- **Layout:** Full width, bounded to max container width (e.g., 1280px).
- **Header:** Large typography (`text-3xl`), descriptive subtitle (`text-secondary`), and a filter/search bar.
- **Grid:** Responsive grid (1 col mobile, 2 col tablet, 3-4 col desktop).
- **Cards:** High aspect ratio vertical cards (A4 proportion). On hover, display a skeleton or zoomed preview, revealing a "Use Template" primary button centered on the card.

### 4. Auth Pages (Login/Register)
- **Layout:** Split screen or centered minimal card.
- **Visuals:** Left half (or background) uses a soft gradient mapping to `brand-500` and `brand-900`.
- **Form:** Centered card, `borderRadius-xl`, `shadow-lg`. Distraction-free (no main navigation). Clear typography, single primary action. Social logins grouped clearly below a divider.

### 5. Profile/Settings
- **Layout:** Two-column. Left for settings navigation (Account, Billing, Preferences), Right for active pane.
- **Refinements:**
  - Distinct sections separated by `border-default`.
  - Use toggle switches instead of checkboxes for settings.
  - Destructive actions (e.g., Delete Account) pushed to bottom, using `border-error` and `text-error`.

---

## 5. Developer Handoff & Implementation Steps

1. **CSS Variables Generation:** Export the provided JSON into [tokens.css](file:///c:/Users/navin/Videos/v/resume-ai-builder/client/src/tokens.css) or map it directly into the Tailwind config (`tailwind.config.js`).
2. **Component Library Update:** Create/Update a `/components` folder for base UI elements (Button, Input, Card) applying these exact classes/variables.
3. **Refactor Existing Pages:** Map legacy classes to the newly defined design tokens without touching Redux/Context state or API calling logic.
4. **Iterative Deployment:** Roll out typography and color roots first, then individual components, and finally the layout updates per page.
