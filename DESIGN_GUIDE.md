# Trimurti College - Modern Design Guide

## 🎨 Design System Overview

This document outlines the modern premium design system used for the Trimurti Arts, Commerce, and Science College website redesign.

---

## Color Palette

### Primary Colors
```
Emerald Green (Primary)
HEX: #0F7C5C | RGB: (15, 124, 92)
Used for: Main CTAs, primary branding, headers, accents

Dark Emerald (Primary Dark)
HEX: #0A5C47 | RGB: (10, 92, 71)
Used for: Hover states, depth, emphasis

Light Emerald (Primary Light)
HEX: #1BA580 | RGB: (27, 165, 128)
Used for: Gradients, secondary highlights, supporting elements

Orange Accent
HEX: #FF6B35 | RGB: (255, 107, 53)
Used for: Star ratings, highlight accents, badges
```

### Neutral Colors
```
Background White: #FFFFFF
Light Background: #F8FAFB
Text Dark: #1A1A1A
Text Light: #666666
Border Gray: #E8E8E8
```

### Color Philosophy
- **Emerald Green**: Symbolizes education, growth, trust, and nature
- **Orange Accent**: Adds energy and warmth, highlights important CTAs
- **Neutrals**: Ensure excellent readability and professional appearance

---

## Typography

### Font Families

**Inter** (Body & UI Elements)
- Weights: 300, 400, 500, 600, 700, 800
- Usage: Body text, navigation, labels, UI components
- Characteristics: Modern, clean, highly readable, excellent for screen display
- Source: Google Fonts

**Manrope** (Headings & Titles)
- Weights: 400, 500, 600, 700, 800
- Usage: All headings (H1-H6), section titles
- Characteristics: Bold, distinctive, excellent hierarchy
- Source: Google Fonts

### Type Hierarchy

```
H1: 3.75rem (60px) | Manrope 800 | Letter-spacing: -1px
    → Hero titles, page headlines

H2: 2.75rem (44px) | Manrope 700 | Letter-spacing: -0.5px
    → Section titles

H3: 1.875rem (30px) | Manrope 700
    → Subsection titles, card headings

H4: 1.5rem (24px) | Manrope 600
    → Form labels, small section titles

H5: 1.25rem (20px) | Manrope 600
    → UI headings

H6: 1rem (16px) | Manrope 600
    → Small headings

Body: 1rem (16px) | Inter 400 | Line-height: 1.75
    → Default paragraph text

Small: 0.875rem (14px) | Inter 400
    → Secondary text, captions

Tiny: 0.75rem (12px) | Inter 500
    → Dates, small labels
```

### Letter Spacing
- Headings: -0.5px to -1px (tighter for impact)
- Body: 0.3px (subtle increase for readability)
- UI Labels: 0.5px (uppercase labels)

---

## Spacing System

Based on 8px baseline grid:

```
4px   (0.25rem)  - Micro spacing
8px   (0.5rem)   - Small spacing
16px  (1rem)     - Default spacing
24px  (1.5rem)   - Medium spacing
32px  (2rem)     - Large spacing
48px  (3rem)     - Extra large spacing
64px  (4rem)     - Section spacing
80px  (5rem)     - Major section spacing
100px (6.25rem)  - Hero section spacing
```

### Application
- **Padding**: Cards use 1.5rem to 2.75rem
- **Margins**: Sections use 80-100px vertical spacing
- **Gaps**: Grid layouts use 2rem to 3rem gaps
- **Line-height**: 1.6 for body, 1.2-1.3 for headings

---

## Components

### Buttons

**Primary Button**
- Background: Gradient (Emerald to Light Emerald)
- Text: White
- Padding: 0.875rem 2.25rem
- Border Radius: 8px
- Shadow: 0 4px 12px rgba(15, 124, 92, 0.3)
- Hover: Lift up (-2px), shadow increases
- Font: Inter 600 | 0.95rem

**Secondary Button**
- Background: Transparent with backdrop blur
- Border: 1.5px rgba(255,255,255,0.3)
- Text: White
- Padding: 0.875rem 2.25rem
- Border Radius: 8px
- Hover: Background becomes white, slightly opaque

**Link Buttons**
- Color: Emerald Green
- Text Decoration: None
- Underline: Scales in on hover (scaleX animation)
- Hover: Color changes to Light Emerald

### Cards

**Feature Cards**
- Background: White
- Border: 1px #E8E8E8
- Border Radius: 16px
- Padding: 2.75rem 2.25rem
- Shadow: 0 4px 16px rgba(0,0,0,0.12)
- Border Top: 4px Emerald gradient (animated on hover)
- Hover: Lift up (-12px), shadow increases

**Department Cards**
- Similar to feature cards
- Header: Emerald gradient background
- Header Bottom: 4px orange accent bar
- Content: White background
- List items: Green checkmarks

**Testimonial Cards**
- White background with top gradient bar
- Star ratings in orange
- Italic quote text
- Author information at bottom
- Circular avatar placeholder

### Navigation Bar

- Background: RGBA(255,255,255,0.98) with backdrop blur
- Position: Sticky at top
- Border Bottom: 1px light gray
- Logo: Emerald green, 1.375rem
- Nav Links: Scale underline on hover
- CTA Button: Emerald gradient with shadow

---

## Animations & Interactions

### Page Load
- Loading spinner: 0.5s fade out
- Content: Fade in with stagger

### Scroll Animations
- Elements: Fade in from bottom (30px translateY)
- Duration: 0.8s cubic-bezier(0.4, 0, 0.2, 1)
- Stagger: 50ms between elements
- Observer: 10% threshold, -100px bottom margin

### Hover States
- Cards: Lift (-8px to -12px)
- Buttons: Lift (-2px), shadow increase
- Links: Underline scale or color change
- Icons: Scale slightly (1.05x)

### Button Ripple (Optional)
- Radial gradient from click point
- Duration: 0.6s
- Color: rgba(255,255,255,0.3)
- Width/Height: Expands to 300px

### Transitions
- Default: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- Fast: 0.15s ease-out (for quick interactions)
- Slow: 0.5s ease (for page transitions)

---

## Responsive Breakpoints

```
Mobile S:  320px
Mobile M:  375px
Mobile L:  425px
Tablet:    768px
Laptop:    1024px
Desktop:   1280px
Wide:      1400px
Ultra:     1920px+
```

### Layout Changes
- **Mobile**: Single column, hamburger menu, large touch targets
- **Tablet**: 2-column grids, optimized spacing
- **Desktop**: 3-4 column grids, full feature display
- **Wide**: 4+ columns, larger spacing

---

## Accessibility Features

### Color Contrast
- Text on background: Minimum 4.5:1
- Large text (18pt+): Minimum 3:1
- All UI components: Pass WCAG AA standards

### Interactive Elements
- Minimum touch target: 44x44px
- Focus indicators: Visible 2px outline
- Keyboard navigation: All interactive elements accessible

### Semantic HTML
- Proper heading hierarchy (H1 → H6)
- Semantic tags: `<nav>`, `<main>`, `<article>`, `<section>`
- Form labels: Associated with inputs via `<label>` or ARIA
- Image alt text: Descriptive for all images

### Motion
- `prefers-reduced-motion`: Animations disabled
- Alternative: Instant state changes for accessibility mode

---

## Shadows & Depth

```
Shadow SM:  0 2px 8px rgba(0, 0, 0, 0.08)
Shadow MD:  0 4px 16px rgba(0, 0, 0, 0.12)
Shadow LG:  0 12px 32px rgba(0, 0, 0, 0.15)
Shadow XL:  0 20px 48px rgba(0, 0, 0, 0.18)
```

### Applications
- SM: Subtle elevation, small cards
- MD: Standard cards, navigation
- LG: Hover states, modals
- XL: Deep layers, overlays

---

## Glassmorphism Effects

### Navigation Bar
- Background: rgba(255,255,255,0.98)
- Backdrop Filter: blur(10px)
- Border: 1px rgba(0,0,0,0.08)
- Shadow: Only when active

### Mobile Menu
- Background: rgba(255,255,255,0.98)
- Backdrop Filter: blur(10px)
- Full screen overlay

### Stat Cards
- Background: rgba(255,255,255,0.12) on gradient
- Backdrop Filter: blur(10px)
- Border: 1px rgba(255,255,255,0.25)

---

## Gradients

### Primary Gradient
```css
background: linear-gradient(135deg, #0F7C5C 0%, #1BA580 100%);
```
Used for: CTAs, headers, featured sections

### Overlay Gradient
```css
background: linear-gradient(135deg, rgba(15, 124, 92, 0.4) 0%, rgba(0, 0, 0, 0.5) 100%);
```
Used for: Hero section overlay

### Accent Gradient
```css
background: linear-gradient(90deg, #0F7C5C 0%, #FF6B35 100%);
```
Used for: Section dividers, top borders

### Footer Gradient
```css
background: linear-gradient(135deg, #0F1419 0%, #1A1F2E 100%);
```
Used for: Footer background

---

## Forms & Inputs

### Text Inputs
- Border: 1px #E8E8E8
- Border Radius: 8px
- Padding: 0.875rem
- Focus: Green border (2px), soft shadow
- Font: 1rem (prevents zoom on mobile)

### Labels
- Font: Inter 500 | 0.95rem
- Color: #1A1A1A
- Margin Bottom: 0.5rem

### Buttons
- Submit: Emerald gradient, white text
- Reset: Transparent, gray text

---

## Icons & Imagery

### Icon Style
- Source: Font Awesome 6.4.0
- Size: 24px (UI), 36px (cards), 2.5rem+ (achievements)
- Color: Match surrounding text or use primary green

### Image Treatment
- Border Radius: 12px (cards), 16px (larger)
- Object Fit: Cover (maintain aspect ratio)
- Lazy Loading: Enabled for performance
- Alt Text: Always provided

### Placeholder Strategy
- Use royalty-free images from Unsplash, Pexels, Pixabay
- Replace with actual college imagery for production
- Maintain consistent aspect ratios (16:9, 4:3, square)

---

## Performance Considerations

### CSS
- Organized by component
- CSS Variables for theme consistency
- Hardware acceleration for animations (transform, opacity)
- Minimal specificity for easy overrides

### JavaScript
- Vanilla JS (no frameworks)
- Event delegation for efficiency
- Debounced scroll events
- Lazy loading for images

### Loading Priority
1. Critical: HTML, fonts, critical CSS
2. High: Core JS, hero image
3. Medium: Other images, secondary CSS
4. Low: Analytics, external scripts

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers: iOS Safari 14+, Chrome Mobile

---

## Design Tokens Reference

### Complete Token List

```
Colors:     Primary, Primary Dark, Primary Light, Accent, Neutrals
Typography: Inter, Manrope, Sizes H1-H6, Body, Small
Spacing:    4px, 8px, 16px, 24px, 32px, 48px, 64px, 80px, 100px
Shadows:    SM, MD, LG, XL
Radius:     8px (small), 12px (medium), 16px (large)
Transitions: Default (0.3s), Fast (0.15s), Slow (0.5s)
Breakpoints: 320px, 375px, 425px, 768px, 1024px, 1280px, 1400px, 1920px
```

---

## Future Enhancements

Potential design improvements:
- Dark mode support (already in CSS)
- Animation on-scroll revealing images
- Interactive 3D elements (using Three.js)
- Custom SVG illustrations
- Advanced micro-interactions
- Variable fonts for even better typography
- CSS custom properties for dynamic theming

---

**Last Updated**: July 2026
**Version**: 1.0
**Design System Created For**: Trimurti Arts, Commerce, and Science College
