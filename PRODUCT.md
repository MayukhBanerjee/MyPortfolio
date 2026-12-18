# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters hiring for full-time AI/ML roles. They skim, decide fast, and compare many portfolios.
Secondary: hiring managers and engineers (they open the Work overlays, TinyLM and code links), and founders or startups hiring an AI engineer.
Anyone else who lands on the site should leave impressed by the content and the craft. (User, 2026-12-18)

## Product Purpose

Personal portfolio for Mayukh Banerjee (AI/ML engineer, Bangalore). It makes a visitor remember him after about 60 seconds and trust the proof behind the story. A resume click or an email is a good outcome but not the main goal. This is version one of the site; the motion and animation across the whole page is the main piece of work now.

## Positioning

A football captain who also ships AI in production. He captained Karnataka's U-17 team to a national gold, and he owns the AI on live products at Easehawk. Another portfolio could not truthfully claim both. The site is framed as a 90-minute match across 10 scenes.

## Operating Context

One long scroll with smooth scrolling and pinned scenes. Order: Hero, Experience, Work, Skills, Problems, Story, How I work, Outside work, Contact. Visitors reach it from a resume, a link or a LinkedIn message. Live at https://mayukh-banerjee.vercel.app. Resume PDF: `public/Mayukh-Banerjee-Resume.pdf`.

## Capabilities and Constraints

- Next.js 16, React 19, TypeScript strict, GSAP + ScrollTrigger, Lenis, R3F only in `components/three/*`, Tailwind v4 for layout only, CSS tokens in `app/globals.css`.
- All copy lives in `data/portfolio.ts`. Every fact has one home. Text and visual never say the same thing.
- Voice: first person, no em dashes, no slogans, no invented details.
- Every scroll animation uses `gsap.matchMedia()` with the reduced-motion key.
- Never show salary or address. Phone only in the contact section.
- Teal `#00d4b4` marks a verified fact, max 5 uses, only on black. The fibre lamp is the one place colour is free.
- 3D only where it explains something.
- Open facts, not to invent: football years and tournament name, Evoke paper link, EcoLoop result, E-Cell event name, Easehawk's OK to name competitors.

## Brand Commitments

Name: Mayukh Banerjee. Type pairing of Archivo (MAYUKH 900 / BANERJEE 200), Instrument Sans, Instrument Serif and JetBrains Mono. "MB" monogram icon. Black and paper palette. Voice test: would Mayukh say it to a recruiter on a call?

## Evidence on Hand

Resume PDF, project write-ups in `data/portfolio.ts` (Moxsend, Scheduler AI, EcoLoop, Evoke, LeBy), GitHub links, portraits in `public/images/`, `public/og.png`. Not available yet, so do not fabricate: `football.jpg`, `diary.jpg`, the Evoke paper link.

## Product Principles

1. Memorable in 60 seconds: the first screen and the first scroll must leave an impression.
2. Proof over claims: real numbers, real links, real builds.
3. Both stories together: football and AI support each other and are never told twice.
4. Motion has a job: it explains or paces the story, never decorates.
5. Rules from CLAUDE.md win over taste.

## Accessibility & Inclusion

Reduced motion gets the static end state. Keyboard access for the calculator and overlays. Phones get two normal screens, not a desktop pin.
