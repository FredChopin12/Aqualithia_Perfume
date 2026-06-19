# Functional Design Document (FDD)
# AQUALITHIA Perfume Website

**Project Name:** AQUALITHIA Official Website  
**Document Type:** Functional Design Document  
**Website Type:** Promotional Website + Product Catalog + Lead Generation  
**Main Goal:** Build a premium, aesthetic, responsive website to promote AQUALITHIA perfume variants and convert visitors into buyers or leads.

---

## 1. System Overview

The AQUALITHIA website is a front-facing brand website designed to promote a luxury perfume collection. The website should present the brand story, product variants, scent notes, packaging details, and order/contact options.

The website should be visually rich but still simple to navigate. The system should support product browsing and direct customer inquiry through WhatsApp or contact form.

The MVP website does not require full e-commerce checkout. The main conversion method is CTA to WhatsApp or order form.

---

## 2. Recommended Tech Stack

The website can be built using the following stack:

```text
Frontend:
- Next.js or React
- TypeScript
- Tailwind CSS
- Framer Motion for animation
- React Icons or custom SVG icons

Content / Data:
- Static JSON or TypeScript product data for MVP
- Optional CMS later if product data becomes larger

Forms:
- Simple client-side form
- Optional backend API route
- Optional integration with email or Google Sheets

Deployment:
- Vercel or Netlify

Assets:
- Product renders
- Box mockups
- Background island illustrations
- Bird icon / logo
```

For MVP, product data can be stored locally in a file such as:

```text
/src/data/products.ts
```

This makes the website easy to build and easy to update.

---

## 3. Main Functional Modules

```text
AQUALITHIA Website
├── Navigation Module
├── Homepage Module
├── Collection Module
├── Product Detail Module
├── Brand Story Module
├── FAQ Module
├── Contact / Order Module
├── WhatsApp CTA Module
├── Animation Module
├── SEO Module
└── Responsive Layout Module
```

---

## 4. Page Structure

## 4.1 Homepage

### Route

```text
/
```

### Purpose

Create a premium first impression and introduce AQUALITHIA as a luxury perfume brand inspired by mystical islands.

### Sections

1. Hero Section
2. Brand Introduction Section
3. Collection Preview Section
4. Signature Bottle Section
5. Fragrance Journey Section
6. Why Choose AQUALITHIA Section
7. CTA Section
8. Footer

---

### 4.1.1 Hero Section

#### Function

Display the main brand message and product image.

#### Content

- Brand name: AQUALITHIA
- Tagline: Discover the Scent of Every Land
- Short description
- Product group image
- CTA buttons:
  - Explore Collection
  - Pre-Order Now

#### UI Behavior

- On page load, hero text fades in.
- Product image slowly floats.
- Background has soft island atmosphere.
- CTA buttons have hover glow effect.

#### Data Needed

```ts
hero = {
  brandName: "AQUALITHIA",
  tagline: "Discover the Scent of Every Land",
  description: "A luxury perfume collection inspired by mystical islands, fresh rivers, deep forests, soft clouds, and the graceful freedom of birds.",
  primaryCta: "Explore Collection",
  secondaryCta: "Pre-Order Now"
}
```

---

### 4.1.2 Brand Introduction Section

#### Function

Explain the AQUALITHIA concept briefly.

#### Content

- Short paragraph about the brand.
- Visual: floating island / bird / water element.

#### UI Behavior

- Text fades in when scrolled into view.
- Background gradient transitions from ocean navy to pearl white.

---

### 4.1.3 Collection Preview Section

#### Function

Display three perfume variants as premium cards.

#### Product Cards

Each card must show:

- Product image
- Box image
- Product name
- Scent family
- Short description
- Main notes
- CTA button

#### Variants

1. Skyland
2. Woodland
3. Dreamland

#### UI Behavior

- Cards appear in 3-column layout on desktop.
- Cards appear stacked on mobile.
- Hovering a card slightly lifts it.
- Background color changes subtly based on variant.

---

### 4.1.4 Signature Bottle Section

#### Function

Highlight the bird-shaped cap as AQUALITHIA's brand signature.

#### Content

- Explanation of bird cap.
- Explanation of consistent bottle design.
- Explanation of premium packaging.

#### UI Behavior

- Show bottle silhouette.
- Add subtle bird flying animation.
- Use glassmorphism card layout.

---

### 4.1.5 Fragrance Journey Section

#### Function

Make users feel that each perfume is a destination.

#### Content Example

```text
Every AQUALITHIA fragrance is created as a land to explore. Skyland brings freshness, Woodland brings warmth, and Dreamland brings softness.
```

#### UI Behavior

- Horizontal journey timeline on desktop.
- Vertical timeline on mobile.
- Each journey point links to product detail page.

---

### 4.1.6 Why Choose AQUALITHIA Section

#### Function

Show value proposition.

#### Points

- Premium bottle design
- Signature bird-shaped cap
- Island-inspired fragrance story
- Gift-ready packaging
- Elegant visual identity
- Three unique scent personalities

---

### 4.1.7 CTA Section

#### Function

Encourage users to order or contact.

#### CTA Text

```text
Ready to discover your land?
Choose your AQUALITHIA fragrance today.
```

#### Buttons

- Shop Collection
- Contact via WhatsApp

---

## 4.2 Collection Page

### Route

```text
/collection
```

### Purpose

Show all perfume variants in one collection page.

### Layout

- Page header
- Short collection intro
- Product grid
- Comparison section
- CTA section

### Product Card Fields

```ts
type ProductCard = {
  id: string
  name: string
  slug: string
  theme: string
  scentFamily: string
  shortDescription: string
  bottleColor: string
  mainNotes: string[]
  image: string
  boxImage: string
  price?: number
}
```

### UI Behavior

- Product grid shows 3 cards.
- Each card has a “View Details” button.
- Each card has a “Pre-Order” button.
- Hover state uses variant-specific glow.

---

## 4.3 Product Detail Page

### Routes

```text
/products/skyland
/products/woodland
/products/dreamland
```

### Purpose

Show complete information about each perfume variant.

### Required Sections

1. Product Hero
2. Scent Story
3. Fragrance Notes Pyramid
4. Bottle Design
5. Packaging Design
6. Mood and Occasion
7. Gallery
8. Recommended Pairing
9. Order CTA
10. Related Products

---

### 4.3.1 Product Hero

#### Content

- Product name
- Variant tagline
- Product image
- Box image
- Short description
- CTA buttons

#### Example for Skyland

```text
AQUALITHIA Skyland
Fresh air, silver skies, river mist, and forest breeze.
```

---

### 4.3.2 Scent Story

#### Function

Create emotional storytelling for each variant.

#### Skyland Story

```text
Skyland captures the feeling of walking through a misty forest island where silver rivers flow under a bright open sky. The scent opens fresh and clean, then settles into soft musk and gentle woods.
```

#### Woodland Story

```text
Woodland is inspired by a warm forest island filled with polished wood, golden amber, and earthy calm. It is bold, mature, and elegant.
```

#### Dreamland Story

```text
Dreamland is a soft escape into a floating island of clouds, vanilla warmth, and creamy musk. It feels gentle, sweet, and comforting.
```

---

### 4.3.3 Fragrance Notes Pyramid

#### Function

Display perfume notes visually.

#### UI Layout

```text
Top Notes
Middle Notes
Base Notes
```

#### Example Data

```ts
notes: {
  top: ["Bergamot", "Fresh Mint", "Green Leaves", "Aquatic Breeze"],
  middle: ["White Tea", "Lily of the Valley", "Forest Herbs", "River Mist"],
  base: ["Soft Musk", "Cedarwood", "Clean Amber"]
}
```

---

### 4.3.4 Bottle Design Section

#### Function

Explain physical product design.

#### Fields

- Bottle color
- Bottle material
- Cap design
- Label style
- Overall mood

---

### 4.3.5 Packaging Design Section

#### Function

Show and explain the box design.

#### Fields

- Box color palette
- Illustration concept
- Main text
- Premium detail
- Gift-ready impression

---

### 4.3.6 Mood and Occasion Section

#### Function

Help users decide when to use each perfume.

#### Example

```ts
occasion: ["Daily use", "Campus", "Office", "Casual hangout"]
mood: ["Fresh", "Clean", "Natural", "Calm"]
```

---

### 4.3.7 Gallery Section

#### Function

Display multiple product images.

#### Image Types

- Bottle front
- Bottle and box
- Close-up cap
- Lifestyle shot
- Variant-themed background

---

### 4.3.8 Order CTA

#### Function

Allow user to contact or order.

#### Buttons

- Order via WhatsApp
- Ask About This Variant
- Back to Collection

---

## 4.4 Brand Story Page

### Route

```text
/story
```

### Purpose

Explain the brand identity and emotional concept.

### Sections

1. About AQUALITHIA
2. Meaning of the Brand
3. The Island Concept
4. The Bird Cap Signature
5. Design Philosophy
6. Product Promise

### Content Structure

```text
AQUALITHIA was created as a fragrance journey through imaginary lands. Each scent represents a different destination, designed through fragrance notes, bottle colors, and packaging illustration.
```

### UI Behavior

- Use editorial layout.
- Large typography.
- Smooth scroll animation.
- Decorative island map background.

---

## 4.5 FAQ Page

### Route

```text
/faq
```

### Purpose

Answer common customer questions.

### UI Component

Accordion FAQ.

### FAQ Data Structure

```ts
type FAQ = {
  question: string
  answer: string
}
```

### Required FAQ Items

```ts
faqs = [
  {
    question: "Apa itu AQUALITHIA?",
    answer: "AQUALITHIA adalah brand parfum premium yang terinspirasi dari konsep pulau-pulau imajinatif, di mana setiap varian memiliki karakter aroma, warna, dan cerita yang berbeda."
  },
  {
    question: "Apa perbedaan Skyland, Woodland, dan Dreamland?",
    answer: "Skyland memiliki karakter fresh dan clean, Woodland memiliki karakter woody amber yang hangat, sedangkan Dreamland memiliki karakter sweet vanilla musky yang lembut."
  },
  {
    question: "Apakah parfum ini cocok untuk hadiah?",
    answer: "Ya. AQUALITHIA dirancang dengan botol dan box premium sehingga cocok untuk hadiah, hampers, ulang tahun, atau momen spesial."
  },
  {
    question: "Bagaimana cara order?",
    answer: "Kamu bisa klik tombol WhatsApp atau mengisi form order di halaman Contact / Order."
  }
]
```

---

## 4.6 Contact / Order Page

### Route

```text
/contact
```

### Purpose

Allow users to contact the brand or send an order request.

### Components

1. Contact information card
2. WhatsApp CTA
3. Order form
4. Social media links
5. Business information

### Form Fields

```ts
type OrderForm = {
  name: string
  phone: string
  selectedVariant: "Skyland" | "Woodland" | "Dreamland" | "Bundle"
  quantity: number
  message: string
}
```

### Form Validation

- Name is required.
- Phone number is required.
- Variant is required.
- Quantity must be at least 1.
- Message is optional.

### Submit Behavior Option 1: WhatsApp Redirect

When user submits form, redirect to WhatsApp with generated message.

Example output:

```text
Halo AQUALITHIA, saya ingin order parfum.

Nama: Nicholas
No HP: 0812xxxx
Varian: Skyland
Jumlah: 1
Catatan: Saya ingin tanya stoknya dulu.
```

### Submit Behavior Option 2: Save to Backend

Optional future behavior:

- Save order inquiry to Supabase.
- Send notification to email.
- Show success message.

For MVP, use WhatsApp redirect.

---

## 5. Component Design

## 5.1 Navbar Component

### Props

```ts
type NavbarProps = {
  transparent?: boolean
}
```

### Elements

- Logo / brand name
- Navigation links
- CTA button
- Mobile menu button

### Behavior

- Sticky on scroll.
- Background becomes slightly blurred after scrolling.
- Mobile menu opens full-screen or slide-down.

---

## 5.2 Button Component

### Variants

```ts
type ButtonVariant = "primary" | "secondary" | "ghost" | "skyland" | "woodland" | "dreamland"
```

### Behavior

- Hover glow
- Smooth transition
- Focus state for accessibility

---

## 5.3 ProductCard Component

### Props

```ts
type ProductCardProps = {
  product: Product
}
```

### Elements

- Bottle image
- Box image
- Product name
- Description
- Main notes
- View details button
- Pre-order button

### Behavior

- Hover lift animation.
- Image scale slightly on hover.
- Variant-specific accent color.

---

## 5.4 FragranceNotes Component

### Props

```ts
type FragranceNotesProps = {
  top: string[]
  middle: string[]
  base: string[]
}
```

### UI

Display notes as a pyramid:

```text
        Top Notes
      Middle Notes
        Base Notes
```

Alternative mobile layout:

```text
Top Notes
Middle Notes
Base Notes
```

---

## 5.5 VariantThemeBackground Component

### Props

```ts
type VariantTheme = "skyland" | "woodland" | "dreamland"
```

### Behavior

Render different decorative background depending on variant:

- Skyland: river mist, birds, forest, silver-blue gradient
- Woodland: amber glow, wood texture, forest shadow
- Dreamland: clouds, cream mist, floating island

---

## 5.6 WhatsAppButton Component

### Props

```ts
type WhatsAppButtonProps = {
  variant?: string
  quantity?: number
  message?: string
}
```

### Function

Generate WhatsApp URL.

### Pseudocode

```ts
function generateWhatsAppUrl({ variant, quantity, message }) {
  const phone = "YOUR_WHATSAPP_NUMBER"
  const text = `
Halo AQUALITHIA, saya tertarik dengan parfum AQUALITHIA.

Varian: ${variant || ""}
Jumlah: ${quantity || ""}
Catatan: ${message || ""}
`
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
}
```

---

## 5.7 FAQAccordion Component

### Props

```ts
type FAQAccordionProps = {
  items: FAQ[]
}
```

### Behavior

- Only one item open at a time or multiple open.
- Smooth expand/collapse animation.
- Accessible keyboard behavior.

---

## 5.8 Footer Component

### Elements

- AQUALITHIA logo/name
- Short brand description
- Navigation links
- Social media links
- Contact information
- Copyright

---

## 6. Data Model

## 6.1 Product Data Type

```ts
export type Product = {
  id: string
  slug: string
  name: string
  variantName: string
  tagline: string
  theme: string
  scentFamily: string
  shortDescription: string
  longDescription: string
  story: string
  bottle: {
    color: string
    material: string
    cap: string
    label: string
    designMood: string
  }
  packaging: {
    colorPalette: string[]
    illustration: string
    boxText: string[]
    mood: string
  }
  notes: {
    top: string[]
    middle: string[]
    base: string[]
  }
  occasion: string[]
  mood: string[]
  images: {
    bottle: string
    box: string
    hero: string
    gallery: string[]
  }
  price?: number
}
```

---

## 6.2 Product Data Example

```ts
export const products: Product[] = [
  {
    id: "skyland",
    slug: "skyland",
    name: "AQUALITHIA Skyland",
    variantName: "Skyland",
    tagline: "Fresh air, silver skies, river mist, and forest breeze.",
    theme: "Fresh forest river island",
    scentFamily: "Fresh Aquatic Green",
    shortDescription: "A fresh and airy fragrance inspired by misty forests, flowing rivers, and birds flying through silver morning skies.",
    longDescription: "Skyland is designed for people who love clean, fresh, and natural scents. It captures the feeling of standing near a clear river surrounded by forest and morning mist.",
    story: "Skyland captures the feeling of walking through a misty forest island where silver rivers flow under a bright open sky.",
    bottle: {
      color: "Silver glass with cool blue and green reflections",
      material: "Clear glass",
      cap: "Sculptural bird-shaped cap",
      label: "Clean premium silver label",
      designMood: "Fresh, natural, airy, elegant"
    },
    packaging: {
      colorPalette: ["Silver", "Soft Blue", "Fresh Green", "Mist White"],
      illustration: "Floating island with forest, river, sky, and birds",
      boxText: ["AQUALITHIA", "SKYLAND"],
      mood: "Fresh, cool, natural, peaceful"
    },
    notes: {
      top: ["Bergamot", "Fresh Mint", "Green Leaves", "Aquatic Breeze"],
      middle: ["White Tea", "Lily of the Valley", "Forest Herbs", "River Mist"],
      base: ["Soft Musk", "Cedarwood", "Clean Amber"]
    },
    occasion: ["Daily use", "Campus", "Office", "Casual hangout"],
    mood: ["Fresh", "Clean", "Natural", "Calm"],
    images: {
      bottle: "/images/products/skyland-bottle.png",
      box: "/images/products/skyland-box.png",
      hero: "/images/products/skyland-hero.png",
      gallery: []
    }
  }
]
```

---

## 7. UI Design System

## 7.1 Design Tokens

```ts
colors = {
  brand: {
    navy: "#0B1F2A",
    pearl: "#F8F5EF",
    silver: "#C9D0D6",
    mistBlue: "#C7DEE8",
    gold: "#C9A45C"
  },
  skyland: {
    silver: "#D7DEE5",
    blue: "#BFDCEB",
    green: "#AFCDB4"
  },
  woodland: {
    brown: "#5A3A28",
    amber: "#B37A3A",
    gold: "#C9A45C"
  },
  dreamland: {
    white: "#F8F5EF",
    cream: "#EEDFC8",
    softGold: "#D8BE7C"
  }
}
```

## 7.2 Spacing

Use consistent spacing:

```text
Small: 8px
Medium: 16px
Large: 32px
Section: 80px - 120px
```

## 7.3 Border Radius

```text
Card radius: 24px
Button radius: 999px
Image radius: 32px
```

## 7.4 Shadows

Use soft premium shadows:

```text
Card shadow: soft blurred shadow
Product shadow: reflective studio shadow
Button shadow: subtle glow
```

---

## 8. Animation Design

## 8.1 Global Animation Rules

Animations must be:

- Smooth
- Slow enough to feel premium
- Not too aggressive
- Optimized for performance

## 8.2 Animation List

### Hero Animation

- Text fade up.
- Bottle floating slowly.
- Background mist moving subtly.

### Product Card Animation

- Card lift on hover.
- Product image scale slightly.
- Glow changes based on variant.

### Section Animation

- Fade-in when entering viewport.
- Slight upward movement.

### Decorative Animation

- Birds flying slowly in Skyland section.
- Amber particles floating in Woodland section.
- Clouds moving slowly in Dreamland section.

---

## 9. SEO Design

## 9.1 Global Metadata

```ts
title: "AQUALITHIA | Luxury Perfume Inspired by Dreamlike Islands"
description: "Discover AQUALITHIA, a premium perfume collection inspired by mystical islands, fresh forests, warm woods, soft clouds, and elegant fragrance storytelling."
keywords: [
  "AQUALITHIA",
  "luxury perfume",
  "premium perfume",
  "parfum aesthetic",
  "parfum premium",
  "parfum fresh",
  "parfum woody",
  "parfum vanilla musk"
]
```

## 9.2 Product Page Metadata

### Skyland

```ts
title: "AQUALITHIA Skyland | Fresh Aquatic Green Perfume"
description: "Skyland is a fresh and airy perfume inspired by misty forests, flowing rivers, silver skies, and birds in the morning air."
```

### Woodland

```ts
title: "AQUALITHIA Woodland | Woody Amber Perfume"
description: "Woodland is a warm woody amber perfume inspired by deep forests, polished wood, golden resin, and earthy elegance."
```

### Dreamland

```ts
title: "AQUALITHIA Dreamland | Sweet Vanilla Musk Perfume"
description: "Dreamland is a soft sweet musky perfume inspired by vanilla clouds, creamy white skies, and dreamy warmth."
```

---

## 10. Responsive Design Rules

## 10.1 Desktop

- Hero uses two-column layout.
- Product cards use three-column grid.
- Large product visuals.
- More decorative island elements.

## 10.2 Tablet

- Hero can still use two columns if space allows.
- Product cards can use two-column layout.
- Decorative elements reduced.

## 10.3 Mobile

- Hero uses single-column layout.
- Product image appears below text.
- Product cards stacked vertically.
- Navigation becomes hamburger menu.
- CTA buttons full width.
- Animations simplified.

---

## 11. Order Flow

## 11.1 WhatsApp Order Flow

```text
User opens product detail page
↓
User clicks “Pre-Order Skyland”
↓
System generates WhatsApp message
↓
User is redirected to WhatsApp
↓
User sends message to seller
```

## 11.2 Contact Form Flow

```text
User opens Contact page
↓
User fills name, phone, variant, quantity, message
↓
User clicks submit
↓
System validates form
↓
System generates WhatsApp message
↓
User is redirected to WhatsApp
```

---

## 12. Error Handling

## 12.1 Form Errors

If required field is empty:

```text
Please fill in your name.
Please enter your phone number.
Please choose a variant.
Quantity must be at least 1.
```

Use Indonesian version if the website language is Indonesian:

```text
Nama wajib diisi.
Nomor HP wajib diisi.
Silakan pilih varian parfum.
Jumlah minimal 1.
```

## 12.2 Broken Image Fallback

If product image fails to load:

- Show placeholder image.
- Display product name.
- Keep CTA visible.

## 12.3 Invalid Product Slug

If user opens unknown product page:

- Show 404 page.
- Provide button back to collection.

---

## 13. Content Management

## 13.1 MVP Content Storage

For MVP, use local data:

```text
/src/data/products.ts
/src/data/faqs.ts
/src/data/site.ts
```

## 13.2 Future CMS Option

If the brand grows, content can be moved to:

- Sanity
- Strapi
- Contentful
- Supabase database

---

## 14. File Structure Recommendation

```text
aqualithia-website/
├── public/
│   ├── images/
│   │   ├── products/
│   │   │   ├── skyland-bottle.png
│   │   │   ├── skyland-box.png
│   │   │   ├── woodland-bottle.png
│   │   │   ├── woodland-box.png
│   │   │   ├── dreamland-bottle.png
│   │   │   └── dreamland-box.png
│   │   ├── backgrounds/
│   │   └── icons/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── collection/
│   │   │   └── page.tsx
│   │   ├── products/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── story/
│   │   │   └── page.tsx
│   │   ├── faq/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── CollectionPreview.tsx
│   │   │   ├── SignatureBottle.tsx
│   │   │   └── CTASection.tsx
│   │   ├── product/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── FragranceNotes.tsx
│   │   │   └── ProductGallery.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── SectionTitle.tsx
│   ├── data/
│   │   ├── products.ts
│   │   ├── faqs.ts
│   │   └── site.ts
│   ├── lib/
│   │   ├── whatsapp.ts
│   │   └── seo.ts
│   └── styles/
│       └── globals.css
├── package.json
└── README.md
```

---

## 15. Acceptance Criteria Per Feature

## 15.1 Homepage

The homepage is complete if:

- Hero section appears correctly.
- AQUALITHIA name and tagline are visible.
- Collection preview shows all 3 products.
- CTA buttons are clickable.
- Page is responsive.
- Visual theme feels premium and island-inspired.

## 15.2 Collection Page

The collection page is complete if:

- Skyland, Woodland, and Dreamland are shown.
- Each card has image, name, description, notes, and CTA.
- View Details opens correct product page.
- Pre-order button opens WhatsApp.

## 15.3 Product Detail Page

Product detail page is complete if:

- Correct product data appears based on slug.
- Fragrance notes pyramid is visible.
- Bottle and packaging details are visible.
- Gallery section is visible.
- Order CTA works.
- Related products appear.

## 15.4 Contact Page

Contact page is complete if:

- Form validates required fields.
- User can select product variant.
- WhatsApp message is generated correctly.
- Social/contact links are visible.

## 15.5 Responsive Design

Responsive design is complete if:

- Website works on 360px mobile width.
- Website works on tablet.
- Website works on desktop.
- Navigation changes to mobile menu.
- Text remains readable.
- CTA buttons are not cut off.

---

## 16. Development Phases

## Phase 1: Setup

- Create project
- Install dependencies
- Setup Tailwind CSS
- Create base layout
- Create design tokens

## Phase 2: Static Pages

- Homepage
- Collection page
- Story page
- FAQ page
- Contact page

## Phase 3: Product System

- Create product data
- Create ProductCard component
- Create dynamic product detail pages
- Create fragrance notes component

## Phase 4: CTA and Forms

- WhatsApp URL generator
- Contact form validation
- Order form behavior

## Phase 5: Visual Polish

- Add animations
- Add background elements
- Add variant-specific themes
- Improve responsive layout

## Phase 6: SEO and Testing

- Add metadata
- Test mobile layout
- Test links
- Test WhatsApp CTA
- Optimize images

---

## 17. Testing Checklist

## 17.1 Functional Testing

- Navbar links work.
- Product cards link to correct pages.
- WhatsApp buttons generate correct message.
- Contact form validation works.
- Product slug page works.
- 404 works for invalid slug.

## 17.2 Visual Testing

- Website looks premium.
- Variant colors are correct.
- Text spacing is clean.
- Product images are not distorted.
- Mobile layout is clean.

## 17.3 Performance Testing

- Images are optimized.
- Page does not lag.
- Animations are smooth.
- Mobile loading feels acceptable.

## 17.4 SEO Testing

- Each page has title and description.
- Product pages have unique metadata.
- Images have alt text.
- Heading hierarchy is correct.

---

## 18. Suggested AI Coding Prompt

Use this prompt for Claude Code, OpenCode, or another AI coding agent:

```text
Build a premium responsive perfume brand website called AQUALITHIA based on the provided PRD and FDD.

The website should be a luxury promotional website and product catalog for three perfume variants: Skyland, Woodland, and Dreamland.

Use a premium island-inspired visual style with floating islands, birds, mist, clouds, forest, river, wood, amber, pearl white, silver, and gold elements.

Required pages:
- Homepage
- Collection page
- Product detail pages using dynamic slug
- Brand Story page
- FAQ page
- Contact / Order page

Required features:
- Responsive navbar
- Product cards
- Fragrance notes pyramid
- Variant-specific colors and backgrounds
- WhatsApp order CTA with generated message
- Contact/order form validation
- Smooth premium animations
- SEO metadata
- Clean reusable component structure

Use TypeScript, reusable components, clean folder structure, and maintainable product data stored in a local data file.
```

---

## 19. Final Notes

The most important thing in this website is the brand feeling.

AQUALITHIA must feel like a luxury perfume brand with a strong visual identity. The website should make users feel that each fragrance is not just a product, but a destination.

The product visuals, copywriting, colors, animation, and layout must work together to create a premium experience.
