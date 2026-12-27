## Request
Build a complete, high-craft car mechanic and automotive service website for Military Car Service in `web/` (Next.js App Router, TypeScript, Tailwind CSS, Framer Motion). The audience is drivers who need trustworthy maintenance, brake service, diagnostics, and repairs — especially military, fleet, and private clients in Germany. The single primary goal is getting visitors to book a service appointment online.

## Facts
- Existing Next.js 16.5.3 App Router project lives in `web/` with routes: `/`, `/services`, `/booking`, `/contact`.
- Dependencies installed: `next`, `react`, `react-dom`, `tailwindcss`, `framer-motion`, `lucide-react`.
- Four generated automotive photographs already exist in `web/public/images/`: `hero-x5.jpg`, `service-brake.jpg`, `service-oil.jpg`, `workshop.jpg`.
- Project brand name used in code: Military Car Service.
- Core rule from `.agent-design/BOOT.md`: respect existing project files and never invent proof (ratings, reviews, client counts, awards, certifications, or prices).

## Assumptions
- Location: Kaiserslautern, Germany, serving military and private drivers near Ramstein `[confirm]`.
- Address: Industriestraße 24, 67655 Kaiserslautern, Germany `[confirm]`.
- Phone: +49 631 555 0192 `[confirm]`.
- Email: service@militarycarservice.de `[confirm]`.
- Opening hours: Mon–Fri 08:00–18:00, Sat 09:00–14:00, Sun closed `[confirm]`.
- Service prices (€149, €289, €95) and durations (60 min, 90 min, 45 min) are placeholder estimates `[confirm]`.
- Prior site figures (`10+` years, `15,400` vehicles, `4.9` rating) are unverified placeholders and must not be presented as proven facts without confirmation `[confirm]`.
- USAREUR VAT-form invoicing support `[confirm]`.
- Frontend-only booking and contact forms (no backend submission API yet).

## Tools
- web search: yes
- run `node`: yes
- look at images: yes
- generate images: yes (via image-generator subagent)
