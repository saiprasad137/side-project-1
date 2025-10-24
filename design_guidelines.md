# Design Guidelines: Professional Consulting Services Website

## Design Approach

**Selected Approach:** Reference-Based with System Foundation
- Primary inspiration: Stripe's clean professionalism + Linear's typography precision
- Secondary influences: Modern B2B service sites prioritizing clarity and trust
- Foundation: Minimal design system with professional polish
- **Rationale:** Consulting services require credibility and clarity - the design should feel established yet modern, avoiding flashy trends while maintaining contemporary appeal

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 222 47% 11% (Deep charcoal for headers, primary text)
- Secondary: 215 20% 45% (Muted blue-gray for supporting text)
- Accent: 217 91% 60% (Professional blue for CTAs and highlights)
- Background: 0 0% 100% (Pure white)
- Surface: 220 13% 97% (Off-white for cards/sections)
- Border: 220 13% 91% (Subtle borders)

**Dark Mode:**
- Primary: 0 0% 98% (Near white for text)
- Secondary: 220 9% 65% (Light gray for supporting text)
- Accent: 217 91% 65% (Slightly lighter blue)
- Background: 222 47% 11% (Deep charcoal)
- Surface: 217 19% 15% (Elevated surfaces)
- Border: 217 19% 22% (Subtle borders)

### B. Typography

**Font Families:**
- Primary: 'Inter' (via Google Fonts) - Clean, professional, excellent readability
- Headings: 'Inter' with tighter letter-spacing (-0.02em to -0.03em)

**Hierarchy:**
- Hero Headline: text-5xl/text-6xl/text-7xl, font-bold, tracking-tight
- Section Headers: text-3xl/text-4xl, font-bold
- Subsection Headers: text-xl/text-2xl, font-semibold
- Body Text: text-base/text-lg, font-normal, leading-relaxed
- Supporting Text: text-sm, text-secondary color

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Consistent spacing creates professional rhythm
- Section padding: py-16 (mobile) to py-24/py-32 (desktop)
- Component gaps: gap-6, gap-8, gap-12
- Container: max-w-7xl mx-auto px-6

**Grid System:**
- Desktop services: grid-cols-3
- Tablet: grid-cols-2
- Mobile: grid-cols-1

### D. Component Library

**Navigation:**
- Clean horizontal nav with logo left, links right
- Sticky/fixed on scroll with subtle shadow
- Mobile: Hamburger menu with slide-in drawer
- CTA button in nav (e.g., "Get Started" or "Contact Us")

**Hero Section:**
- Full-width, generous vertical padding (min-h-[600px])
- Two-column layout: Compelling headline + hero image
- Primary CTA + Secondary link
- Trust indicator below CTAs (e.g., "Trusted by innovative companies")

**Service Cards:**
- Three-column grid on desktop
- Icon or subtle graphic at top
- Clear headline (text-xl font-semibold)
- Descriptive text (2-3 lines)
- Hover state: subtle lift (shadow-lg transform)
- Background: surface color with border

**Contact Section:**
- Two-column layout: Form + Contact information
- Form fields: Name, Email, Company, Message
- Professional form styling with focus states
- Contact details: Email, phone, office hours

**Footer:**
- Multi-column layout (3-4 columns on desktop)
- Quick links, Services, Company info, Social links
- Newsletter signup optional
- Copyright and legal links at bottom

### E. Visual Elements

**Cards & Surfaces:**
- Subtle rounded corners: rounded-lg to rounded-xl
- Soft shadows: shadow-sm default, shadow-lg on hover
- Border treatment: border border-gray-200/border-gray-800

**Buttons:**
- Primary: Accent color, white text, px-6 py-3, rounded-lg
- Secondary: Outline with accent color, hover fill
- Text links: Accent color with underline on hover

**Animations:** Minimal and purposeful
- Page transitions: Fade-in on scroll for sections (subtle, once)
- Hover states: Smooth color/shadow transitions (duration-300)
- No distracting or continuous animations

## Images

**Hero Section Image:**
- Professional team collaboration or modern office environment
- Placement: Right side of hero, 50% width on desktop
- Style: High-quality, professional photography
- Treatment: Subtle rounded corners (rounded-2xl)

**Service Section Icons:**
- Simple, line-style icons representing each service area
- Size: 48x48 or 64x64
- Color: Accent color or muted primary

**About Section (if included):**
- Team photo or modern workspace
- Placement: Beside company description text
- Style: Authentic, professional imagery

## Page Structure

**Homepage Sections:**
1. Hero (with image): Compelling value proposition + visual credibility
2. Services Overview: 3-column grid showcasing core offerings
3. Why Choose Us: 2-column benefits/differentiators
4. Process/Approach: Simple 3-4 step visual flow
5. Call-to-Action: Centered, focused conversion section
6. Footer: Comprehensive navigation and info

**About Page:**
- Company story and mission
- Team values/approach
- Optional: Team member cards

**Contact Page:**
- Centered contact form
- Additional contact methods and information
- Location/office hours if applicable

## Key Design Principles

1. **Clarity Over Cleverness:** Information should be immediately digestible
2. **Professional Polish:** Every element refined and intentional
3. **Trust Building:** Design communicates stability and expertise
4. **Purposeful White Space:** Breathing room emphasizes important content
5. **Consistent Hierarchy:** Clear visual path guides users to key actions