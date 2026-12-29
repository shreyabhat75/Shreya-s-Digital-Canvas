# Shreya Mohan Bhat · Developer portfolio

This static portfolio connects Shreya’s work in full-stack engineering, AI and research with her experience in music and community education. It includes an interactive home page, three project case studies and a compact recruiter view with an A4 print stylesheet.

## Run locally

Use **Node.js 24** and npm. The project includes an npm lockfile and an `.nvmrc`. Node 22 users should use at least 22.18 for compatibility with the lint tools. No application server, credentials, paid APIs or environment variables are required.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a reproducible clean install, use `npm ci`.

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

Only deploy **dist/**. React 19 renders a separate HTML document for every route at build time. The browser hydrates the markup for interactive controls and uses React Router for navigation. Each document contains a title, canonical URL, description, social card metadata and JSON-LD before JavaScript runs. The build also generates robots.txt and sitemap.xml from the domain and project list. Open the site through HTTP or HTTPS so absolute asset paths, downloads and the clipboard work correctly.

| Route | Content |
| --- | --- |
| `/` | Portfolio, skills, experience, education, research, community and contact |
| `/projects/voice-prescription-writer` | Dictation, physician review, storage and PDF export |
| `/projects/yana-shri` | Carnatic violin learning, signal processing and theory assistance |
| `/projects/fuelguard` | Fleet records, reconciliation and review |
| `/recruiter` | Printable résumé overview with links and contact details |

## Source guide

React, strict TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React and React Router power the site. Space Grotesk, Inter and JetBrains Mono are served locally from Fontsource packages. The hero uses native links over a custom projected trefoil. It provides five shortcuts to relevant sections and requires no animation to operate.

| Location | What to edit |
| --- | --- |
| `src/data/portfolio.ts` | Contact information, domain, résumé, certificate, projects, dates, research, leadership and skills |
| `src/types/portfolio.ts` | Contracts for projects, assets and site settings |
| `src/components/` | Navigation, metadata, project layouts, home sections and shared controls |
| `src/pages/` | Home, project detail and recruiter templates |
| `src/styles/` | Theme variables, responsive rules, layouts and A4 print rules |
| `src/render.tsx` | Static HTML generation and deployment asset checks |
| `public/images/` | Project captures and folders for future profile and event photos |
| `public/resume/` | Only the public, approved PDF |
| `scripts/` | Original procedural artwork and social image generators |
| `tests/check.mjs` | Local browser QA for the production output |

## Update the portfolio

- Edit `person`, `education`, `internship`, `site.certificate`, `conference` and the other exports in the data file. Check the introductory copy and measured highlights whenever the underlying facts change. The first education entry is the current degree.
- Add a typed object to `projects` with a unique lowercase URL slug, an accent, links, a summary, verified steps and evidence. Keep the first entry as the featured internship project or update the internship link. The order controls display and next-project navigation. Add smaller work to `otherProjects`. Omit a repository, contribution or screenshot when unavailable. Run a new build to generate the route and sitemap.
- Use 16:10 WebP captures named `public/images/projects/<base>-720.webp` and `<base>-1440.webp`. Set `screenshot` to `{ base: 'your-base', alt: 'A brief description of this public screen' }`. Omit the extension and width suffix in the data. A missing screenshot displays an original workflow illustration. Never include private patient or account information.
- Set `site.portrait` to a path such as `/images/profile/shreya.webp` to replace the orbit with an approved portrait. Add real event photos only with suitable permission. The current leadership layout is text-based. `site.certificate.image` optionally adds an inline image, and `site.certificate.url` opens the certificate.
- Edit the CSS custom properties under `:root` and `:root[data-theme=light]` in `src/styles/base.css` to change the palette. Both themes honor reduced motion. The selected theme is saved under `portfolio-theme` when local storage is available.
- To regenerate the local artwork, run `node scripts/art.mjs`. To refresh the 1200 × 630 social image, run `npm run build`, then `node scripts/social.mjs` and build once more. These utilities use headless Chrome. All required generated graphics are included.

## Résumé and privacy

The provided public copy removes the phone number and its separator from the PDF content stream. It retains the original body and ten embedded links. The original personal PDF is outside this repo. The separate conference material is on the website and in Recruiter View. It has not been appended to the source résumé.

Before publishing, decide whether to keep the phone-free version, replace it with another approved version or disable it. Anything pushed to a public repository or placed in a hosted public directory can be downloaded, including linked certificates with signatures and document identifiers.

1. Place only the approved file at `public/resume/Shreya_Mohan_Bhat_Resume.pdf`. Never put private originals in this directory.
2. Keep the corresponding `site.resume` path for both browser viewing and downloads. Set it to `null` to hide the controls and omit the PDF from the built output. Also remove the file from the source tree if the repository itself will be public and the file should be private.
3. Rebuild and verify the links, selectable text and print layout. Development mode serves files in `public/` directly, so use it locally only.

## Evidence and limits

- The supplied résumé is the source for dates, education, professional contributions, leadership metrics and the [journal article](https://doi.org/10.5281/zenodo.18104803). The additional documents confirm the [MERN internship](https://drive.google.com/file/d/1UVYOBru6X6A4lUHzTcBioFqEmsJ18_P3/view?usp=sharing), [fitness paper presentation](https://drive.google.com/file/d/1zFWHG9TsU6Gy2Px6IBtOeHHL42Hht53T/view?usp=sharing) and [Yana Shri Best Presentation Award](https://drive.google.com/file/d/1nKWZD-Hw8kVLDOQ47YGvvMr8DcU9hJeg/view?usp=sharing). The latter two links open conference certificates. No proceedings publication is claimed for those talks.
- [Voice Prescription Writer](https://github.com/shreyabhat75/Voice-Prescription-Writer) uses a verified workflow graphic. Its [Render endpoint](https://voice-rx-frontend.onrender.com) repeatedly returned a startup page with HTTP 503 during capture. Check availability before sharing and add a public screenshot when possible. The 69 backend tests are from the résumé, separate from this site’s QA.
- [Yana Shri](https://github.com/shreyabhat75/Yana_Shri) and [FuelGuard](https://github.com/shreyabhat75/FuelGuard) use screenshots of their public sign-in pages. No authenticated screens were accessed. FuelGuard uses synthetic records for testing. Individual contribution boundaries, savings and deployment outcomes have not been independently established. The case study describes the documented implementation and avoids claiming those outcomes.
- LinkedIn restricted automated checks. Its link matches the résumé. No portrait or event photos were supplied. External hosts, Google Drive sharing settings and demo availability may change.

## Verify

After building, run `npm test` with Chrome installed. The tests launch a loopback-only Vite preview. Set `BROWSER=msedge` to select Edge or `BROWSER=chromium` with Playwright’s Chromium installed. The suite uses Playwright and axe-core to inspect all routes, keyboard focus, theme persistence, mobile navigation, clipboard feedback, the résumé popup and downloads, links, page metadata, printing, missing images and overflow. The copy test writes the portfolio address to the browser clipboard. Test files go to `tmp/check/`. Set `CAPTURE=yes` to produce review images under `review/`. The default print proof goes to `tmp/recruiter-print.pdf`.

A local audit provides a baseline. Recheck public hosting, network performance, screen-reader behavior and third-party links after deployment.

## Deploy and connect www.shreya-bhat.me

1. Review the PDF and linked documents, test a production build, and select a single production host. No DNS or hosting changes occur when building locally.
2. **Vercel**. Import the repository as a Vite project, select Node 24, build with `npm run build` and serve `dist`. The included `vercel.json` maps extensionless project and recruiter paths to their static HTML files.
3. **Netlify**. Import the repository and use the build command, output directory and rewrites in `netlify.toml`. You can alternatively upload the contents of a verified `dist` directory to a static host that serves directory indexes.
4. **Cloudflare Pages**. Configure a Git build with the same command and directory, or upload the built files. The generated route directories each include an index document. Keep directory indexes enabled. Avoid broad SPA rewrites that replace pre-rendered project pages with the home document.
5. Open the host’s preview URL. Test direct loads and refreshes of every route, the PDF, social.png, robots.txt and sitemap.xml.
6. Add `www.shreya-bhat.me` in the selected host’s domain settings. Use the exact DNS records supplied by the host, keeping any existing email and Yana Shri subdomain records intact. Configure the apex to redirect to www if desired. Confirm HTTPS and canonical URLs. Changing the domain also requires updating `site.domain`, regenerating the build and reviewing the embedded portfolio link in the résumé. See the [Vercel domain guide](https://vercel.com/docs/domains/working-with-domains/add-a-domain) or [Netlify domain guide](https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/).
