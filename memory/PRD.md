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
- Hero section with CTA, trust badges
- Services bento grid (Installation, Repairs, Maintenance, Ducted)
- 24/7 Emergency callout section
- Testimonials marquee (6 reviews)
- Service Areas with Shadcn Tabs (Bunbury, Margaret River, Collie, Manjimup)
- Quote form (POST /api/quotes) with service dropdown
- Contact form (POST /api/contact)
- Sticky glass navbar with mobile Sheet menu
- Dark footer with Instagram, Facebook, Google Reviews links
- Cabinet Grotesk + Satoshi typography from Fontshare
- Scroll reveal animations
- All data-testid attributes for testing
- Backend: 8/8 API tests passing
- Frontend: All pages and forms working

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
