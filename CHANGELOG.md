# CHANGELOG - Liquid Glass Cards Redesign

## Summary
Visual redesign of the landing page with Apple Liquid Glass / glassmorphism style. All changes are visual-only; no text content, routes, analytics, or form wiring was modified.

## Files Modified

### Components
- `src/components/Hero.tsx` - Restored full-bleed hero section
- `src/components/Problem.tsx` - Applied glassmorphism to 6 cards, enlarged icons
- `src/components/Solution.tsx` - Applied glassmorphism to 6 cards, enlarged icons

### Styles
- `src/app/globals.css` - Added glassmorphism styles and global polish

## CSS Classes Added

### `.glass-card`
- Liquid glass card style with frosted pane background
- Visible at rest (no hover required)
- Includes:
  - Backdrop blur (16px) with saturation
  - Translucent border
  - Inside highlight via `::before` pseudo-element
  - Specular sheen via `::after` pseudo-element
  - Smooth transitions on hover

### `.glass-icon`
- Glass-tinted circular icon wrapper
- Radial gradient background
- Backdrop blur effect
- Responsive sizing support

### `.halo-before`
- Subtle gradient halo behind cards
- Radial gradient for depth

### `.section-glass-bg`
- Section background for glass readability
- Blue-teal gradient mist
- Subtle noise texture overlay

## Icon Sizing Changes

### Problem Section (6 cards)
- Mobile: 56px container (w-14 h-14)
- Desktop: 64px container (md:w-16 md:h-16)
- Large Desktop: 72px container (lg:w-[72px] lg:h-[72px])
- Icons: 32px → 36px → 40px (responsive)

### Solution Section (6 cards)
- Same responsive sizing as Problem section

## Hero Section Changes

- Removed container constraints on background
- Full-bleed gradient background (edge-to-edge)
- Gradient opacity adjusted to 0.06 (from 0.08)
- Background now spans full viewport width

## Accessibility Improvements

- Focus states added for all interactive elements
- 2px focus ring with primary blue color
- Respects `prefers-reduced-motion`
- Transitions optimized (transform/opacity only)
- All hit targets ≥ 44px maintained

## Performance Optimizations

- Only transform/opacity transitions (GPU-accelerated)
- Respects `prefers-reduced-motion` preference
- No layout shift on load
- Optimized backdrop-filter usage

## Visual Polish

- Increased card padding (p-6 sm:p-7 md:p-8)
- Enhanced shadow depth
- Smooth hover transitions (180ms)
- Icon color transitions on hover
- Section backgrounds for better glass visibility

## Testing Checklist

- ✅ Hero is full-bleed
- ✅ Icons are visibly larger (64-72px desktop)
- ✅ Glassmorphism visible at rest on all 12 cards
- ✅ No layout shift on load
- ✅ No overflow at 360/768/1280px widths
- ✅ All forms, links, nav anchors work as before
- ✅ No innerText changes anywhere
- ✅ Focus states visible on keyboard navigation
- ✅ AA contrast maintained

