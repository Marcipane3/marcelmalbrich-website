# Roadmap: Marcel Malbrich Personal Website

## Overview

The site is built in four horizontal layers, in order: get the technical foundation live (repo, deploy pipeline, custom domain) with a placeholder page; establish the single light-theme design system (Tailwind tokens, responsive shell); fill in every real content page (Home, About, Experience, Projects with three entries, Personal/Hobbies, Contact); then build the separate, unlinked lab subdomain with its first live experiment. Each phase produces something Marcel can see live in a browser before moving to the next.

## Phases

**Phase Numbering:**

- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation & Deployment Pipeline** - Repo, Next.js scaffold, and custom domain live on Vercel with a placeholder page (completed 2026-06-17)
- [x] **Phase 2: Design System** - Single light theme via centralized Tailwind tokens, applied to a responsive page shell (completed 2026-10-27)
- [x] **Phase 3: Site Content** - All real pages and project entries live on the main site (completed 2026-10-28)
- [ ] **Phase 4: Hidden Lab** - Separate lab subdomain deployment with one working experiment

## Phase Details

### Phase 1: Foundation & Deployment Pipeline

**Goal**: The technical foundation exists — code lives in GitHub, deploys automatically to Vercel, and is reachable at the real custom domain.
**Depends on**: Nothing (first phase)
**Requirements**: INFRA-01, INFRA-02, INFRA-03
**Success Criteria** (what must be TRUE):

  1. Visiting `marcelmalbrich.com` shows a live page served by Vercel (even if placeholder content)
  2. Pushing a change to the GitHub repo's main branch results in an automatic new deployment, with no manual deploy step
  3. The codebase's full history is tracked in GitHub, visible to Marcel

**Plans**: 2 plans
Plans:
**Wave 1**

- [x] 01-01-PLAN.md — Scaffold Next.js + Tailwind app in /main, build placeholder page, push to new public GitHub repo

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 01-02-PLAN.md — Create Vercel project (auto-deploy from GitHub), connect marcelmalbrich.com via Cloudflare DNS

### Phase 2: Design System

**Goal**: The site has one consistent, professional visual identity that holds up on any screen size.
**Depends on**: Phase 1
**Requirements**: DSGN-01, DSGN-02
**Success Criteria** (what must be TRUE):

  1. Every page uses the same light color palette and typography, defined once in the Tailwind config rather than hardcoded per page
  2. There is no dark mode toggle or alternate theme anywhere on the site
  3. A visitor can read and navigate the site comfortably on both a phone-sized and desktop-sized screen

**Plans**: 2 plans

Plans:
**Wave 1**

- [x] 02-01-PLAN.md — Replace design tokens in globals.css with the full handoff token set; swap Geist for Newsreader + Public Sans in layout.tsx

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 02-02-PLAN.md — Build Header.tsx (sticky nav, MM monogram, mobile-scroll) and Footer.tsx; wire both into layout.tsx

### Phase 3: Site Content

**Goal**: A recruiter or peer can browse the live site and come away with a clear, accurate picture of who Marcel is, his career, his projects, and how to reach him.
**Depends on**: Phase 2
**Requirements**: PAGE-01, PAGE-02, PAGE-03, PAGE-04, PAGE-05, PROJ-01, PROJ-02, PROJ-03, PROJ-04, PROJ-05
**Success Criteria** (what must be TRUE):

  1. Visitor lands on a Home page with a summary and can navigate to every other section from there
  2. Visitor can read Marcel's professional summary on an About page
  3. Visitor can see a structured Experience/CV timeline reflecting Marcel's real career history
  4. Visitor can browse a Projects page showing Hometown Festival, PPM Rollout (sanitized), Cookbook App, and henmarsell, each in a shared long-card layout with images, what it was, what Marcel did, and what he learned
  5. Visitor can view a Personal/Hobbies page (sailing, confirmation-class teaching, other hobbies) in the same long-card style, and can contact Marcel via a simple mailto link or lightweight form

**Plans**: TBD
**UI hint**: yes

Plans: built page by page as quick tasks

- [x] Projects page (quick 261027-hg8) — live, wording approved 2026-10-27
- [x] Experience page (quick 261027-ubw) — live, wording approved 2026-10-27
- [x] Contact page (fast task, commit 25cf4c5) — live 2026-10-28
- [x] Personal page (fast task, commit 4d7569b) — live 2026-10-28, photos pending
- [x] Home + About pages (fast task, commit 524be53) — live 2026-10-28, portrait photo pending

### Phase 4: Hidden Lab

**Goal**: Marcel has a private, working space to publish experimental builds without any risk to the main site's stability or professional presentation.
**Depends on**: Phase 1
**Requirements**: LAB-01, LAB-02, LAB-03
**Success Criteria** (what must be TRUE):

  1. `lab.marcelmalbrich.com` is live as its own Vercel project, deployed independently from the main site
  2. No link to the lab exists anywhere in the main site's navigation or pages — it's reachable only by typing the URL directly
  3. At least one interactive experiment (widget, AI-powered demo, or animation prototype) works when visited in the lab

**Plans**: TBD
**UI hint**: yes

Plans: built inline 2026-10-28

- [x] Lab app in `lab/` (own deps; noindex + robots disallow-all) with experiment index — commit 092608f
- [x] First experiment: "Find the bottleneck" process game (LAB-03) — commit 092608f
- [x] No link from main site (LAB-02) — verified by grep
- [ ] Vercel project (Root Directory `lab/`) + `lab.marcelmalbrich.com` CNAME in Cloudflare (LAB-01) — needs Marcel

## Post-launch additions

- [x] Citchen case study page `/projects/citchen` (2026-11-28) — built from the Citchen showcase brief (`docs/showcase/STORY.md` in the Citchen repo): hero numbers, origin story, honest product section, animated "watch it build" re-enactment, cost block, operating model, eight learnings, credits and CTA. Citchen card on /projects and the home teaser now link to it. Open items from the brief (client positioning, Henrik's own sentence, friend's name) still need Marcel.

- [x] Photos added (2026-11-28): home portrait, project cards for festivals, Citchen and henmarsell, skiing card on /personal, three app screenshots on /projects/citchen. Web copies are resized with metadata (incl. GPS) stripped; originals stay in `Content/`. Still without a photo: PPM rollout card, football card.

## Backlog

### 999.1: Playful layer (idea, not scheduled)

**Raised**: 2026-10-27 by Marcel, after the Projects page went live.
**Idea**: Keep the professional site calm and credible, but add an optional, more playful way to explore it, e.g. a small 2D world you walk through with an avatar, a book whose pages turn chapter by chapter, or mini-games that reveal content. Inspired by a 2D app Marcel's brother built; the result must be an original design.
**Open question first**: Who should this attract, and what should they feel or do afterwards?
**Proposed route**: Prototype in the hidden lab (Phase 4) first; graduate to the main site only once it works and gets good feedback. The plain pages always stay the complete, accessible version.
**Kickoff prompt**: `.planning/seeds/playful-layer-kickoff.md`

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

(Phase 4 depends only on Phase 1's deployment pipeline being established — its content/design are independent of Phases 2-3 and could in practice run in parallel, but is sequenced last per the locked horizontal-layers build order.)

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Deployment Pipeline | 2/2 | Complete   | 2026-06-17 |
| 2. Design System | 2/2 | Complete | 2026-10-27 |
| 3. Site Content | 5/5 pages | Complete (photos pending) | 2026-10-28 |
| 4. Hidden Lab | 3/4 | Built, awaiting Vercel + DNS | - |
