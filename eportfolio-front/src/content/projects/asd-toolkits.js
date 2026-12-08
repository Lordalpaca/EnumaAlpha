export default {
  slug: "asd-toolkits",
  title: "ASD Toolkits: Bangkok on the Spectrum",
  description:
    "A public directory of services, organisations, events and benefits for autistic people and their families in Bangkok, built with a product partner for a Bangkok Metropolitan Administration programme. Includes org-scoped admin, OTP-protected visitor edit requests and a full changelog.",
  thumbnail: "/projects/asd-toolkits/home.jpg",
  tags: [
    "Next.js",
    "TypeScript",
    "Accessibility",
    "Thai i18n",
    "Role-based Admin",
    "OTP",
    "Playwright",
    "axe",
  ],
  category: "web",
  date: "2026",
  content: `
## Overview

**ASD Toolkits** helps autistic people and their families in Bangkok find the support they need: organisations, benefits, events and services, filtered by need and age group. It is a rebuild of an earlier prototype, done with a product owner and a partner at the Bangkok Metropolitan Administration (BMA).

[Open the live demo →](https://bangkok-on-the-spectrum.vercel.app)

![Home page](/projects/asd-toolkits/home.jpg)

## Directory

Search, filter by need category and age group, and read benefits written in plain Thai. Empty sections hide themselves, dates support the Buddhist calendar, and every filter lives in the URL so results can be shared.

![Organisations directory](/projects/asd-toolkits/orgs.jpg)

![Events, including events with no fixed location](/projects/asd-toolkits/events.jpg)

![Benefits](/projects/asd-toolkits/benefits.jpg)

## Admin and trust

- **Organisation-scoped admin.** Partners such as the BMA can edit only their own data.
- **Roles.** Super admin (manages admins, table editor, changelog) and limited editors.
- **Visitor edit requests.** Anyone can propose a correction without an account, protected by a one-time code (6 digits, 5 minute expiry, rate limits and attempt caps).
- **Changelog.** Every change stores before and after values and who made it.

![Admin login](/projects/asd-toolkits/admin_login.jpg)

## Designed for the audience

Calm visual design, mobile-first layouts (checked from 360 px upward), and accessibility checks with axe and Playwright across every page and viewport.

![Mobile view](/projects/asd-toolkits/mobile-home.jpg)

## What I Did

- Audited the previous prototype and decided what to reuse, restyle or rebuild
- Wrote the requirements and built the whole front end with typed interfaces and mock backends, so a real database can be swapped in later
- Designed the OTP, rate limiting and session rules for visitor edits
- Built the org-scoped admin, role model and changelog
- Set up automated screenshot and accessibility verification
- Deployed a public demo with demo-mode safeguards (banner, noindex, fail-closed OTP in production)

## Technical Skills

- Next.js App Router, TypeScript
- Role-based access control and audit logging
- OTP and rate-limiting design
- Accessibility testing (axe, Playwright)
- Thai typography, Buddhist-year dates, bilingual content
  `,
};
