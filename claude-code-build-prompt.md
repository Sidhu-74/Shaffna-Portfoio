# Claude Code Prompt — Build Shaffna Mushtaq's QA Portfolio

You are working inside the existing portfolio project repository in VS Code. Build the portfolio using the existing project structure and the content in `content.md`.

## Primary objective

Create a polished, responsive, multi-page QA Engineer portfolio for **Shaffna Mushtaq**. The visual reference is:

https://aladesign.cz/

Treat this reference as the design source of truth. Study the live reference carefully before implementation. Reproduce its editorial composition and interaction language as closely as possible, adapted to a QA professional portfolio.

This is not a request for a generic developer portfolio, SaaS landing page, dashboard, or template-based portfolio.

## Read these files first

1. Read `content.md` completely. It is the content source of truth.
2. Inspect the full repository: package files, framework, routing, existing components, styling, assets, fonts and scripts.
3. Identify the current stack and continue using it unless there is a compelling technical reason not to.
4. Do not replace a working project setup or rewrite the app architecture unnecessarily.
5. If the reference website is accessible, inspect its desktop and mobile layouts, page structure, typography, colour values, image proportions, spacing, navigation behaviour, hover states, scrolling and transitions. Do not rely only on a screenshot or a text description.

## Reference fidelity — highest priority

The finished website should feel like it belongs to the same visual design family as https://aladesign.cz/.

Study and reproduce, as closely as practical:

- Overall editorial art direction and restrained visual language.
- Exact or closely matched colour palette, including background and text colours.
- Font family, font weights, letter spacing, line height and typographic scale.
- Main content width, grid, margins, whitespace and section spacing.
- Navigation position, typography, hover behaviour and responsive menu.
- Hero composition and large headline treatment.
- Project index / case-study listing structure.
- Approach section layout and content rhythm.
- Image sizes, crops, aspect ratios and positioning.
- Footer / final call-to-action composition.
- Scroll-triggered reveals, transitions, hover animations and page transitions where present.
- Mobile layout behaviour and responsive typography.

Do not redesign the reference into your own preferred style. Do not add design trends that are absent from the reference.

If the website cannot be inspected from the development environment, use the reference URL and the available browser tools if present. Do not pretend to have measured exact values that you could not inspect. Make a best-effort implementation and clearly document any unavoidable approximation.

## Strict visual constraints

- Use the reference website's palette. Do not invent a new palette.
- Use the reference website's typography or the closest technically available match.
- Keep the portfolio editorial, minimal and professional.
- No dashboard aesthetic.
- No generic grids of rounded cards.
- No glassmorphism.
- No gradients, glows, neon accents, decorative noise or sparkles.
- No random oversized statistics.
- No fake product screenshots or fabricated testing dashboards.
- No unrelated illustrations.
- No colourful technology logos.
- No visual elements that make this look like a UI/UX designer portfolio.

### Monochrome technology and skill visuals

- All technology logos must be monochrome black or white.
- On light backgrounds use black logos; on dark backgrounds use white logos.
- Preserve official logo proportions and clear space. Never stretch or distort them.
- Use official brand assets where available and permitted. If a reliable monochrome asset is unavailable, use a clean text wordmark or a neutral monochrome icon instead of a coloured logo.
- Skills are capabilities, not brands. Use a consistent set of monochrome line icons for skill categories.
- Every logo/icon needs an accessible text label and appropriate alt text.
- Do not use coloured hover states. Use only restrained opacity, position or underline treatments consistent with the reference.

## Information architecture and pages

Build the following pages or routes, matching the reference's simple navigation model:

### Home
- Minimal navigation: INFO / APPROACH / INDEX / CONTACT.
- Hero introduction for Shaffna.
- Conversion-rate element only as the homepage numerical performance highlight.
- Approach preview.
- Selected project index linking to the four individual case studies.
- Closing statement and contact CTA.
- Do not add other homepage metrics.

Important: `content.md` does not contain a verified conversion-rate value. Do not invent one. Do not substitute another metric. Keep the conversion-rate element unpublished/hidden until a verified value and measurement context are supplied. Do not show a fake percentage or a placeholder that looks like a real metric.

### INFO
Include:
- Professional profile and summary.
- Professional experience timeline.
- Education and training.
- Tech Stack section with monochrome logos.
- Skills section with monochrome line icons.
- Programming languages.
- Resume, LinkedIn and GitHub links.

Professional experience details contain fields marked `[CONFIRM]` in `content.md`. Do not publish placeholders. Keep the experience entry hidden or render only verified facts until employer, official title and dates are confirmed.

### APPROACH
Present Shaffna's QA methodology in a clear editorial sequence:
- Understand requirements and workflows.
- Plan test scenarios and risks.
- Execute appropriate testing.
- Document defects with evidence.
- Retest and validate.
- Collaborate with relevant teams.

### INDEX / PROJECT LIST
Use an editorial list inspired by the reference's case-study index, not a set of dashboard cards:
1. LEAD101 CRM
2. ERP Dashboard
3. VMSh Healthcare Website
4. Motherly Android

Each item must open its own project detail page.

### Individual case-study pages
Create separate routes/pages for:
- LEAD101 CRM
- ERP Dashboard
- VMSh Healthcare Website
- Motherly Android

Use the common case-study structure in `content.md`: project context, product overview, QA objective, scope, responsibilities, approach, findings, tools, evidence, contribution and learnings. Add previous/next project navigation if it fits the reference.

Do not fabricate product UI screenshots. Use only supplied genuine screenshots or original neutral diagrams/typographic compositions that are clearly illustrative. If no project assets exist, build the design around typography and layout rather than fake interfaces.

### CONTACT
Include only verified contact details from `content.md`:
- Email
- LinkedIn
- GitHub
- Resume link

Do not publish the phone number.

## Content integrity — non-negotiable

`content.md` is the source of truth. Follow it exactly.

Never invent:
- Employer names or employment dates.
- Job titles beyond the verified title.
- Conversion rate or any other performance metric.
- Project defect counts other than the verified LEAD101 figure.
- Defects fixed or validated.
- Test coverage percentages.
- Before/after performance gains.
- Revenue, conversion or business impact.
- Project-specific tools unless the content confirms their use.
- Project screenshots or client details.

Maintain the distinction:
- Identified = QA discovered it.
- Recommended = QA suggested a change.
- Implemented = the development team made the change.
- Validated = QA retested and confirmed it.
- Impact = measured or otherwise evidenced result.

Do not imply Shaffna implemented development fixes unless explicitly confirmed.

For LEAD101, the verified statement is “300+ application defects identified and documented.” Never rewrite this as “300+ defects fixed.”

For Motherly Android, the metrics are recorded measurements, not proof of optimisation. The project context must be confirmed before labelling it as professional client work.

For conversion rate, no verified value exists. Omit the metric value until provided.

Do not publish any `[CONFIRM]` fields or square-bracket editorial notes.

## Animation and interaction direction

Recreate the reference's animation character rather than adding unrelated motion.

1. Inspect the reference to determine the actual animation behaviour before implementing.
2. Match its pacing, easing, distance, opacity and trigger behaviour as closely as practical.
3. Prefer restrained, purposeful motion: subtle entrance reveals, image transitions, link hover feedback and smooth navigation if these exist in the reference.
4. Avoid excessive parallax, bouncing, spring effects, cursor-following gimmicks, scroll hijacking and long blocking preloader animations unless the reference clearly uses them.
5. Keep motion performant and avoid layout shifts.
6. Respect `prefers-reduced-motion`; provide a reduced-motion experience.
7. Ensure all interactions work with keyboard and touch, not hover alone.
8. Do not make essential text or navigation dependent on animation to become visible.

If using GSAP or another animation library, first check whether the project already has one. Do not add a heavy dependency for simple transitions. Clean up animation instances and event listeners correctly.

## Technical and implementation requirements

- Preserve the existing framework, package manager and project conventions.
- Use reusable components and a maintainable page/content structure.
- Keep project content data separate from layout components where practical.
- Use semantic HTML and accessible landmarks.
- Ensure keyboard navigation, visible focus states, descriptive link labels and sufficient contrast.
- Add responsive layouts for desktop, tablet and mobile.
- Optimise image sizes and loading; use lazy loading for below-the-fold media.
- Avoid layout shifts and unnecessary JavaScript.
- Use local assets when available; do not hotlink random images.
- Add proper page titles, meta descriptions, canonical strategy if the project supports it, Open Graph metadata and favicon handling.
- Use meaningful URL slugs for each project.
- Ensure direct navigation to each route works, including refresh.
- Add a clear 404/not-found state if routing supports it.
- Do not add fake forms. If a contact form is not configured to submit, use clear email/contact links instead.
- Keep code clean, typed where the project uses TypeScript, and free of avoidable console errors.

## Suggested build sequence

1. Audit the repository and report the existing framework, routing, styling approach and available assets.
2. Inspect the reference website and create a concise reference breakdown: fonts, palette, layout, navigation, section sequence and motion.
3. Map `content.md` into the site's pages and identify content that must remain hidden pending confirmation.
4. Build the global design foundation: fonts, tokens, layout widths, spacing, responsive rules and motion primitives.
5. Build the shared navigation and footer.
6. Build the homepage.
7. Build INFO, APPROACH and CONTACT.
8. Build the project index and four individual case-study pages.
9. Add monochrome technology logos and skill icons.
10. Implement reference-matched animation and interaction.
11. Test responsive layouts, keyboard access, reduced motion, direct routes and loading performance.
12. Run the project's lint, type-check and build commands. Fix errors before finishing.

## Working method

- Do not stop after producing a plan. Implement the site in the existing project.
- Do not overwrite user work without inspecting it first.
- Make focused changes and keep the project runnable.
- If a required asset or confirmed fact is missing, do not invent it. Use a neutral layout treatment or omit the unpublished content.
- Ask a question only if a missing detail blocks a correct implementation. Otherwise continue with verified content.
- After implementation, summarise what was built, list any missing assets or `[CONFIRM]` details, and provide the exact commands to run the project locally.

## Definition of done

The work is complete only when:
- The website has the complete page structure.
- The visual result closely follows the reference rather than a generic portfolio template.
- The homepage has no invented metrics and no unverified conversion-rate value.
- The four project pages contain only verified content.
- Tech stack logos and skill icons are monochrome.
- Professional experience placeholders are not publicly displayed.
- Desktop, tablet and mobile layouts work.
- Motion is restrained, reference-inspired and accessible.
- Navigation, links and project routes work.
- The project passes its available lint/type-check/build checks.
