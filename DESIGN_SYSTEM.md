# VoiceCraft Design System

## Brand Overview

**VoiceCraft** is a professional voice talent platform for the audiovisual industry. The design language reflects creativity, technology, and trust through a modern dark theme with vibrant accent colors.

---

## Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Primary 50 | `#f0f4ff` | rgb(240, 244, 255) | Lightest tint |
| Primary 100 | `#e0e9ff` | rgb(224, 233, 255) | Light backgrounds |
| Primary 200 | `#c7d6fe` | rgb(199, 214, 254) | Borders, dividers |
| Primary 300 | `#a5b8fc` | rgb(165, 184, 252) | Inactive states |
| Primary 400 | `#8191f8` | rgb(129, 145, 248) | Hover states |
| **Primary 500** | `#6366f1` | rgb(99, 102, 241) | **Main brand color** |
| Primary 600 | `#5145cd` | rgb(81, 69, 205) | Pressed states |
| Primary 700 | `#4338a8` | rgb(67, 56, 168) | Dark accents |
| Primary 800 | `#382f88` | rgb(56, 47, 136) | Very dark |
| Primary 900 | `#312a6c` | rgb(49, 42, 108) | Darkest |

### Accent Colors (Pink/Magenta)

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Accent 50 | `#fff1f3` | rgb(255, 241, 243) | Lightest tint |
| Accent 100 | `#ffe1e6` | rgb(255, 225, 230) | Light backgrounds |
| Accent 200 | `#ffc8d2` | rgb(255, 200, 210) | Borders |
| Accent 300 | `#ffa1b3` | rgb(255, 161, 179) | Inactive |
| Accent 400 | `#ff6b8a` | rgb(255, 107, 138) | Hover |
| **Accent 500** | `#f83b65` | rgb(248, 59, 101) | **Secondary brand** |
| Accent 600 | `#e5183f` | rgb(229, 24, 63) | Pressed |
| Accent 700 | `#c11035` | rgb(193, 16, 53) | Dark |
| Accent 800 | `#a01131` | rgb(160, 17, 49) | Very dark |
| Accent 900 | `#86132f` | rgb(134, 19, 47) | Darkest |

### Dark Theme Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Dark 50 | `#f6f6f9` | rgb(246, 246, 249) | Light text |
| Dark 100 | `#ececf2` | rgb(236, 236, 242) | Secondary text |
| Dark 200 | `#d5d6e2` | rgb(213, 214, 226) | Disabled text |
| Dark 300 | `#b1b3c8` | rgb(177, 179, 200) | Placeholder text |
| Dark 400 | `#878aa9` | rgb(135, 138, 169) | Muted text |
| Dark 500 | `#686c8e` | rgb(104, 108, 142) | Secondary UI |
| Dark 600 | `#535576` | rgb(83, 85, 118) | Borders |
| Dark 700 | `#444560` | rgb(68, 69, 96) | Card backgrounds |
| **Dark 800** | `#1a1b2e` | rgb(26, 27, 46) | **Main background** |
| **Dark 900** | `#0f0f1a` | rgb(15, 15, 26) | **Darkest background** |

### Semantic Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| Success | `#10b981` | rgb(16, 185, 129) | Approved, active, positive |
| Warning | `#f59e0b` | rgb(245, 158, 11) | Pending, caution |
| Error | `#ef4444` | rgb(239, 68, 68) | Rejected, errors |

---

## Gradients

### Primary Gradient
```css
background: linear-gradient(to right, #6366f1, #5145cd);
/* Primary 500 → Primary 600 */
```

### Accent Gradient
```css
background: linear-gradient(to right, #f83b65, #e5183f);
/* Accent 500 → Accent 600 */
```

### Brand Gradient (Primary to Accent)
```css
background: linear-gradient(135deg, #6366f1, #f83b65);
/* Used for logos, hero elements, special highlights */
```

### Glass Card Effect
```css
background: rgba(26, 27, 46, 0.5);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
```

---

## Typography

### Font Family
```css
font-family: 'Inter', system-ui, -apple-system, sans-serif;
```

### Font Weights
- **Light:** 300
- **Regular:** 400
- **Medium:** 500
- **Semibold:** 600
- **Bold:** 700
- **Extrabold:** 800

### Type Scale

| Name | Size | Weight | Line Height | Usage |
|------|------|--------|-------------|-------|
| Display | 48px | 800 | 1.1 | Hero headlines |
| H1 | 36px | 700 | 1.2 | Page titles |
| H2 | 24px | 700 | 1.3 | Section headers |
| H3 | 20px | 600 | 1.4 | Card titles |
| H4 | 18px | 600 | 1.4 | Subsections |
| Body | 16px | 400 | 1.5 | Paragraphs |
| Body Small | 14px | 400 | 1.5 | Secondary text |
| Caption | 12px | 500 | 1.4 | Labels, badges |
| Overline | 11px | 600 | 1.3 | Categories (uppercase) |

---

## Spacing

Base unit: **4px**

| Name | Value | Usage |
|------|-------|-------|
| xs | 4px | Tight spacing |
| sm | 8px | Small gaps |
| md | 16px | Default spacing |
| lg | 24px | Section gaps |
| xl | 32px | Large sections |
| 2xl | 48px | Page margins |
| 3xl | 64px | Hero sections |

---

## Border Radius

| Name | Value | Usage |
|------|-------|-------|
| sm | 6px | Small buttons, badges |
| md | 8px | Inputs, small cards |
| lg | 12px | Cards, panels |
| xl | 16px | Large cards |
| 2xl | 24px | Modals, featured cards |
| full | 9999px | Pills, circular buttons |

---

## Shadows

### Elevation Levels

```css
/* Subtle */
box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

/* Small */
box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);

/* Medium */
box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* Large */
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

/* Primary Glow */
box-shadow: 0 0 20px rgba(99, 102, 241, 0.4);

/* Accent Glow */
box-shadow: 0 0 20px rgba(248, 59, 101, 0.4);
```

---

## Components

### Buttons

#### Primary Button
```css
background: linear-gradient(to right, #6366f1, #5145cd);
color: white;
padding: 12px 24px;
border-radius: 12px;
font-weight: 600;
box-shadow: 0 4px 14px rgba(99, 102, 241, 0.25);
transition: all 0.2s;

/* Hover */
background: linear-gradient(to right, #8191f8, #6366f1);
box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
```

#### Secondary Button
```css
background: #444560;
color: white;
padding: 12px 24px;
border-radius: 12px;
border: 1px solid rgba(255, 255, 255, 0.1);
font-weight: 600;

/* Hover */
background: #535576;
```

#### Accent Button
```css
background: linear-gradient(to right, #f83b65, #e5183f);
color: white;
padding: 12px 24px;
border-radius: 12px;
box-shadow: 0 4px 14px rgba(248, 59, 101, 0.25);
```

### Cards (Glass Morphism)
```css
background: rgba(26, 27, 46, 0.5);
backdrop-filter: blur(12px);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
padding: 24px;

/* Hover */
border-color: rgba(99, 102, 241, 0.3);
```

### Input Fields
```css
background: #1a1b2e;
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 12px;
padding: 12px 16px;
color: white;

/* Focus */
border-color: #6366f1;
box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
```

### Status Badges
```css
/* Pending */
background: rgba(245, 158, 11, 0.2);
color: #f59e0b;

/* Approved */
background: rgba(16, 185, 129, 0.2);
color: #10b981;

/* Rejected */
background: rgba(239, 68, 68, 0.2);
color: #ef4444;
```

---

## Iconography

- **Style:** Lucide React (outline style)
- **Stroke Width:** 2px
- **Sizes:**
  - Small: 16px
  - Default: 20px
  - Large: 24px
  - XL: 32px

---

## Animation

### Transitions
```css
/* Fast (hover states) */
transition: all 0.15s ease;

/* Default */
transition: all 0.2s ease;

/* Slow (modals, panels) */
transition: all 0.3s ease;
```

### Keyframes

#### Pulse (recording indicator)
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

#### Waveform
```css
@keyframes waveform {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.5); }
}
```

#### Glow
```css
@keyframes glow {
  0% { box-shadow: 0 0 5px rgba(99, 102, 241, 0.5); }
  100% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8); }
}
```

---

## Logo Usage

### Logo Mark
- Sound wave + shield fusion
- Gradient: Primary 500 → Accent 500
- Minimum size: 32px
- Clear space: 8px on all sides

### Logo Colors
- **Full color:** Gradient on dark background
- **Monochrome:** White on dark, Primary 500 on light

---

## Accessibility

- **Contrast Ratios:** All text meets WCAG AA (4.5:1 for normal, 3:1 for large)
- **Focus States:** Visible focus rings using Primary 500
- **Color Blindness:** Status indicators include icons, not just color
- **Motion:** Respect `prefers-reduced-motion`

---

## File Exports

### CSS Variables
See `src/index.css` for Tailwind configuration

### Figma/Design Tokens
Available upon request

---

*Last updated: February 2026*
