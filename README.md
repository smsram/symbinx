# Symbinx Digital Agency

A high-end, premium web application for Symbinx, featuring a "Spatial Liquid Glass" design aesthetic. 

## Design Philosophy & Aesthetics
- **Spatial Liquid Glass**: Combines deep "void black" backgrounds with striking neon mint and jade accents. 
- **WebGL Hero**: Implements immersive, interactive 3D elements powered by React Three Fiber and GSAP for kinetic scrolling.
- **Premium UI**: Uses custom typography (Montserrat, Space Grotesk, Inter), magnetic hover elements, and smooth dynamic layouts.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion & GSAP
- **3D / Spatial**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)

## Current Status
Currently implemented features:
- **Start Page**: The main landing page is fully implemented with the following sections:
  - Hero Section (WebGL spatial bubbles)
  - Services / Ecosystem (Bento grid layout)
  - Selected Work (GSAP horizontal scrolling showcase)
  - Interactive 3D Sandbox
  - Investment / Pricing (Toggleable glass cards)
  - Global Navbar (Scroll tracking, mobile responsive) and Footer

## Development

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
