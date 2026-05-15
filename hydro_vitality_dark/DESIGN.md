---
name: Hydro-Vitality Dark
colors:
  surface: '#101418'
  surface-dim: '#101418'
  surface-bright: '#353a3e'
  surface-container-lowest: '#0a0f13'
  surface-container-low: '#181c20'
  surface-container: '#1c2024'
  surface-container-high: '#262a2f'
  surface-container-highest: '#31353a'
  on-surface: '#dfe3e8'
  on-surface-variant: '#c1c6d6'
  inverse-surface: '#dfe3e8'
  inverse-on-surface: '#2d3135'
  outline: '#8b909f'
  outline-variant: '#414754'
  surface-tint: '#adc7ff'
  primary: '#adc7ff'
  on-primary: '#002e68'
  primary-container: '#1a73e8'
  on-primary-container: '#ffffff'
  inverse-primary: '#005bc0'
  secondary: '#6ddd81'
  on-secondary: '#003914'
  secondary-container: '#30a550'
  on-secondary-container: '#003210'
  tertiary: '#55d7ed'
  on-tertiary: '#00363e'
  tertiary-container: '#008393'
  on-tertiary-container: '#000607'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc7ff'
  on-primary-fixed: '#001a41'
  on-primary-fixed-variant: '#004493'
  secondary-fixed: '#89fa9b'
  secondary-fixed-dim: '#6ddd81'
  on-secondary-fixed: '#002108'
  on-secondary-fixed-variant: '#005320'
  tertiary-fixed: '#9eefff'
  tertiary-fixed-dim: '#55d7ed'
  on-tertiary-fixed: '#001f24'
  on-tertiary-fixed-variant: '#004e59'
  background: '#101418'
  on-background: '#dfe3e8'
  surface-variant: '#31353a'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: Work Sans
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.5px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin: 20px
---

## Brand & Style
The design system for Jal-Sanchay Tracker is built on a "Vitality & Stewardship" philosophy. It targets environmentally conscious users who value precision and progress. In this dark iteration, the brand personality feels even more technical and focused, evoking the quiet depth of a deep reservoir or the clarity of a night sky over a protected ecosystem.

The design style is a blend of **Minimalism** and **Corporate/Modern** aesthetics, optimized for low-light environments. It utilizes deep surface tones to reduce eye strain, paired with high-quality functional typography to ensure professional reliability. The interface relies on organic transitions and a soft, layered approach to data visualization, making the act of water conservation feel rewarding and structured.

## Colors
The palette is rooted in a nocturnal natural ecosystem. The **Primary Blue** acts as a luminous signal for navigation and primary buttons. The **Secondary Green** signifies sustainability and growth, used specifically for success states, conservation milestones, and "eco-friendly" badges. 

A **Tertiary Teal** bridges the two, used for data visualization and secondary accents to prevent visual monotony. The neutral palette uses deep charcoals and navy-greys to maintain a crisp, modern feel, ensuring the primary colors remain the focal point of the user's attention against the dark background.

## Typography
This design system pairs **Manrope** for headlines with **Work Sans** for body and UI labels. Manrope provides a modern, geometric clarity that feels contemporary and high-tech, perfect for the "Tracker" aspect of the app. Work Sans is utilized for its exceptional readability at smaller sizes and its professional, neutral tone that ensures the conservation data is the hero.

Headlines use tighter letter spacing and heavier weights to create a strong visual anchor, while body text maintains generous line heights to ensure long-form tips on water saving remain accessible and easy to digest in low-light conditions.

## Layout & Spacing
The layout follows a **Fluid Grid** model optimized for Android handheld devices. It utilizes a 4-column structure for mobile, with 20px outside margins and 16px gutters. The spacing rhythm is based on a 4px baseline grid to ensure mathematical harmony between all elements.

Vertical rhythm is strictly maintained with 16px or 24px gaps between card components to prevent the UI from feeling cluttered. Content containers should utilize dynamic padding based on the "md" (16px) unit to maintain a consistent internal "breathability."

## Elevation & Depth
The design system employs **Tonal Layers** to create a sense of organized hierarchy. In this dark mode, depth is primarily communicated through lighter surface tones rather than heavy shadows. Backgrounds are kept at a deep charcoal, while primary cards sit on a "Level 1" elevation with a slightly lighter surface container color.

Shadows are used sparingly; they are highly diffused and dark, serving to subtly lift floating action buttons (FABs) from the background. Interaction states, such as a pressed card, should decrease in tonal brightness, while FABs sit at a higher elevation to signify their importance in the water-logging flow.

## Shapes
The shape language is defined as **Rounded**, utilizing a 0.5rem (8px) base corner radius. This choice reflects the fluid nature of water while maintaining the structural integrity of a professional tool. 

Larger containers, such as dashboard cards, should use `rounded-lg` (16px) to appear more welcoming and "soft." Interactive components like buttons should use `rounded-xl` (24px) or full pill-shapes to invite touch and distinguish them clearly from informational card elements.

## Components
- **Buttons:** Primary buttons are pill-shaped with a solid blue fill. Secondary buttons use a tonal green outline or low-opacity fill for "Eco-actions."
- **Cards:** Dashboard cards must use a Surface Container background (slightly lighter than the main background) with Level 1 tonal elevation. They contain internal padding of 16px.
- **Chips:** Used for filtering water sources. These use a `rounded-lg` shape with a dark tonal fill and high-contrast primary or secondary text labels.
- **Input Fields:** Outlined style with 8px rounded corners. The border glows with the primary blue on focus.
- **Progress Bars:** Thick, rounded tracks. The track should be a dark neutral, and the fill should be a gradient from Primary Blue to Tertiary Teal to represent fluid movement.
- **Lists:** Clean, divider-less lists using 16px vertical spacing. Each list item should have a subtle hover/tap state using a 10% opacity primary blue overlay.
- **Conservation Tracker:** A custom circular gauge component for daily water limits, using the secondary green to indicate "Safe" levels and shifting toward blue as the limit is approached.