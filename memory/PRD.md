# DG Air Southwest - PRD

## Original Problem Statement
Build a modern, high-converting website for DG Air Southwest, an HVAC company in South West Western Australia. Target residential and commercial customers for AC installation, repairs, and maintenance.

## Architecture
- **Frontend**: React + Tailwind CSS + Shadcn UI (port 3000)
- **Backend**: FastAPI + MongoDB (port 8001)
- **Database**: MongoDB (quotes, contact_requests collections)

## User Personas
- Homeowners (20-65) needing AC install/repair
- Commercial clients, strata, real estate agents
- Builders and house/land package developers
- Emergency callout customers

## Core Requirements
- Professional, approachable, conversion-driven design
- Black #010101 / White #FAFAFA color scheme
- Pages: Home, Services, About, Contact
- Quote form and contact form with MongoDB storage
- Service areas with suburb-specific SEO content
- Google reviews display, social links in footer

## What's Been Implemented (Dec 2025)
- Full 4-page website (Home, Services, About, Contact)
- Real DG Air Southwest logo (DG monogram) in navbar and footer
- All stock images replaced with client's real team/work photos from Google Drive
- Real social links: Instagram (@dgairsouthwest), Facebook (profile), Google Reviews search
- Hero section with CTA, trust badges, and owner photo background
- Services bento grid with real work photos
- 24/7 Emergency callout section
- Testimonials marquee with Google Reviews link
- Service Areas with Shadcn Tabs (Bunbury, Margaret River, Collie, Manjimup)
- Quote form (POST /api/quotes) and Contact form (POST /api/contact)
- Cabinet Grotesk + Satoshi typography, monochrome #010101/#FAFAFA design

## Prioritized Backlog
### P0 (Critical)
- None remaining

### P1 (Important)
- Add rate limiting to quote/contact form endpoints (spam prevention)
- Connect to real Google Reviews API or embed
- Replace placeholder social media URLs with real ones
- Add reCAPTCHA or honeypot to forms

### P2 (Nice to Have)
- Admin dashboard to view/manage quote requests
- Email notifications on new quote submissions
- Blog/content section for SEO
- Individual suburb pages for deeper SEO
- Google Maps embed on contact page
- Real logo integration (client has logo in sub-account)

## Next Tasks
- Integrate real Google Business reviews
- Add email notification on form submission
- Set up proper social media links
- Add sitemap.xml and robots.txt for SEO
