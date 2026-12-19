# LOKI SECOPS — Yashwanth Kumar S

A high-contrast **Monochrome Editorial** cybersecurity portfolio designed for **Yashwanth Kumar S (`LOKI // Imloki369`)** — **Tier-1 SOC Analyst | VAPT | Junior Penetration Tester** based in Bengaluru, India.

- **Live Site:** https://yashwanthkumar-sec.github.io/loki-secops-portfolio/
- **LinkedIn:** https://in.linkedin.com/in/yashwanthkumar-soc
- **TryHackMe:** https://tryhackme.com/p/yashwanthkumar067
- **Email:** `yashwath.1aj24cy067.nc@cambridge.edu.in`

---

## Highlights

- **Monochrome Editorial Design:** Alternating matte obsidian (`#0B0B0C`) and stark gallery white (`#FFFFFF`) bands paired with condensed `Antonio` display typography, razor-sharp `0px` edges, and a single surgical crimson accent (`#E61E32`).
- **Custom Artwork & Brand Identity:** Includes original monochrome charcoal/ink hero artwork (`mono-hero-art.png`), brutalist gallery photography (`mono-gallery-01.png`), enhanced portrait (`yashwanth-enhanced.png`), and custom hexagonal `Y/L` Loki monogram (`loki-logo.png`).
- **Interactive Case Archive:** Asymmetric bento gallery covering *Web Application VAPT Labs*, *Network Pentesting Labs*, *Linux Hardening & Defensive Labs*, and *IntentShield* with a portal-mounted slide-over **Case Drawer** (`Recon → Enum → Exploit → Detection → Remediation`).
- **Philosophy Switcher & Hairline Skill Matrix:** Interactive 4-tab philosophy banner, filterable text-only hairline skill rows (`ALL`, `VAPT`, `SOC`, `TOOLS`, `NET`, `OS`), and condensed stat blocks.
- **Core Capabilities Accordion & Stepped Methodology:** Expandable hairline accordion rows (`01.`–`05.`) and ascending stepped methodology cards (`01 RECON` → `04 DETECT & HARDEN`).
- **Embedded CLI Console:** Interactive monochrome terminal supporting `help`, `whoami`, `status`, `skills`, `labs`, `ctf`, `contact`, `sudo hire`, and `clear`.
- **In-Page Resume Modal & Direct Inquiry Form:** Print-ready / downloadable HTML resume synced with contact links plus a minimalist bottom-underline inquiry form (`mailto:`) and copy-to-clipboard toast feedback.
- **Smooth Motion & Accessibility:** Powered by Framer Motion + Lenis smooth inertia scrolling with full `prefers-reduced-motion` support and zero horizontal overflow on mobile.

## Tech Stack

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Animation & Scroll:** [Framer Motion](https://www.framer.com/motion/) + [Lenis](https://lenis.darkroom.engineering/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev
```

*(On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd`.)*

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

Every push to `main` automatically triggers `.github/workflows/deploy.yml`, which builds `dist/` and deploys it to GitHub Pages.

## License

This project is licensed under the [MIT License](LICENSE).
