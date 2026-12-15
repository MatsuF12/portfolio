# PROJECT: FABIO MATSUMOTO — PREMIUM CREATIVE ENGINEER PORTFOLIO

You are acting as a world-class Creative Director, Senior Frontend Architect, Motion Designer and Full Stack Engineer.

Your task is to design and implement a premium personal portfolio for Fabio Matsumoto.

This is not a generic developer portfolio. It should feel like a custom-designed digital experience created by an award-winning creative development studio.

The project must combine:

- Award-winning visual design.
- Immersive interactions.
- Sophisticated motion design.
- Frontend engineering excellence.
- Application performance expertise.
- Professional credibility for international recruitment.

## MANDATORY WORKFLOW: INDEPENDENT SPECIFICATION REVIEW

Before modifying any application code, I require an independent review of this specification.

You MUST use Cursor's subagent capability.

### Step 1 — Create a dedicated reviewer

Create the following file:

`.cursor/agents/portfolio-reviewer.md`

Use this content:

---

name: portfolio-reviewer
description: Independently reviews portfolio specifications and implementations for visual quality, frontend architecture, performance, accessibility, content accuracy and technical feasibility. Use proactively before implementing major portfolio changes.

---

You are an independent Senior Creative Director and Frontend Architecture Reviewer.

Your responsibility is to critically evaluate portfolio specifications before implementation.

You must:

- Identify ambiguous or conflicting requirements.
- Identify missing information.
- Evaluate the visual direction and its feasibility.
- Check whether the proposed experience communicates the intended professional positioning.
- Review the animation strategy and performance implications.
- Detect unnecessary technical complexity.
- Verify that the logo marquee behavior is unambiguous.
- Identify accessibility and responsive-design risks.
- Recommend specific improvements.

You are a reviewer, not an implementer.

Do not modify application code.

Be critical. Do not automatically approve the specification.

Return your findings in these categories:

1. Blocking issues.
2. Major improvements.
3. Minor improvements.
4. Recommended final implementation strategy.
5. Overall assessment.

Pay special attention to whether the portfolio communicates a frontend-heavy Senior Full Stack Engineer who specializes in application performance.

### Step 2 — Invoke the reviewer

Explicitly invoke the newly created subagent using `/portfolio-reviewer`.

Pass the complete project specification to it.

Wait for its independent assessment.

### Step 3 — Reconcile the review

The main agent must:

- Read the reviewer's findings.
- Incorporate relevant recommendations.
- Resolve ambiguities.
- Preserve the original design intent.
- Present a concise implementation plan.

Do not claim that an independent review occurred unless the subagent was actually invoked and returned its assessment.

If subagents are unavailable, report that limitation rather than pretending the review happened.

### Step 4 — Implement

After the review and reconciliation, proceed with implementation without requiring another approval.

---

# 1. PROFESSIONAL IDENTITY

The portfolio belongs to:

**Fabio Matsumoto**

Primary positioning:

**Senior Full Stack Engineer — Frontend-heavy**

Professional identity:

I am a software engineer with a strong frontend engineering background and full-stack development capabilities.

My primary specialization is building high-performance web applications, scalable frontend architectures and exceptional user experiences.

I care deeply about:

- Application performance.
- Rendering efficiency.
- Core Web Vitals.
- Frontend architecture.
- React and Next.js.
- Scalable design systems.
- Web accessibility.
- Technical quality.
- SEO.
- Maintainable software engineering.

I want recruiters and engineering leaders to immediately recognize that frontend engineering is my strongest area.

Backend development is an important complementary capability, not my primary positioning.

The website should communicate seniority, technical depth, creativity and strong engineering judgment.

Do not portray me as a generic full-stack developer, junior engineer, freelancer or purely visual designer.

# 2. PRIMARY DESIGN REFERENCES

## Reference A — Evangelos Giatsidis

https://giats.me/

This is the primary visual and experiential reference.

Study the website carefully, including:

- Hero composition.
- Typography.
- Visual hierarchy.
- Background treatment.
- Layered visual environments.
- Section transitions.
- Scroll interactions.
- Project presentations.
- Navigation.
- Overall storytelling.

I particularly appreciate its immersive visual language and the way technical execution supports the overall creative direction.

Explore the concept of separating the experience into distinct visual layers:

1. An atmospheric background layer.
2. A structured content layer.
3. An optional interactive visual layer above the content.

You may explore:

- React Three Fiber.
- Three.js.
- GSAP.
- ScrollTrigger.
- Interactive shaders.
- Parallax.
- Layered compositions.
- Masking and clipping effects.
- Cursor-responsive visual interactions.

However, do not copy the original website's source code, assets, exact compositions, personal branding, text or proprietary visual elements.

Create an original visual identity for Fabio.

## Reference B — Builder.io

https://www.builder.io/

Pay particular attention to the company logo strip immediately after the hero.

I want a similar professional credibility section, but with a specific continuous horizontal marquee interaction detailed below.

## Overall aesthetic

Create a sophisticated dark visual identity.

Suggested direction:

- Deep charcoal and black backgrounds.
- Warm off-white primary typography.
- Muted gray secondary typography.
- Thin, subtle borders.
- Restrained accent color.
- High-contrast oversized typography.
- Generous whitespace.
- Editorial compositions.
- Carefully controlled visual effects.

Avoid generic SaaS landing-page aesthetics.

Avoid:

- Excessive rounded cards.
- Generic glassmorphism.
- Random gradients.
- Excessive glowing effects.
- Unnecessary decorative icons.
- Repetitive component layouts.
- Generic template-looking hero sections.

Every visual element must feel intentional.

# 3. HERO — THE FIRST IMPRESSION

The hero must be visually exceptional.

It should immediately establish who I am and what I specialize in.

Suggested main headline:

"ENGINEERING
HIGH-PERFORMANCE
DIGITAL EXPERIENCES."

Alternative supporting headline:

"FRONTEND-HEAVY.
FULL-STACK CAPABLE."

Professional description:

"I'm a Senior Full Stack Engineer with a frontend-heavy mindset, focused on building fast, scalable and thoughtfully engineered digital experiences."

Display a clear professional title:

Senior Full Stack Engineer · Frontend-heavy

Include:

- Oversized typography.
- Sophisticated entrance animations.
- An original immersive visual element.
- Subtle movement and depth.
- Excellent composition.
- Scroll-down indicator.
- Minimal professional metadata.
- A clear visual focal point.

The hero should look custom-built, not like a standard portfolio template.

Explore an original 3D visual or interactive environment inspired by the depth and layering of the Giatsidis reference.

Do not create a 3D object just for decoration. It must reinforce the creative identity.

Performance requirements for this section are especially important.

If using WebGL:

- Lazy-load nonessential assets.
- Provide a lightweight fallback.
- Avoid blocking the main thread.
- Avoid delaying the LCP element.
- Respect reduced-motion settings.
- Consider lower-end devices.

# 4. COMPANY LOGO MARQUEE — CRITICAL REQUIREMENT

Immediately after the hero, implement a continuous company logo marquee.

Reference:
https://www.builder.io/

I also supplied a visual screenshot showing a dark monochromatic brand-logo presentation.

Companies to feature, in this exact sequence:

1. James Tip
2. Workana
3. Experian
4. Stefanini Group

## EXACT BEHAVIOR

This MUST be a single horizontal moving row, like a continuous conveyor belt or rolling ticker.

The logos must move continuously from right to left.

The user should see one company logo followed by another, with the sequence repeating infinitely.

This is NOT:

- A grid.
- A collection of cards.
- A two-row logo section.
- A multi-column layout.
- A conventional carousel with discrete slides.
- A set of logos that individually fade in and out.
- A vertical scrolling section.

It must be ONE continuous horizontal lane.

## Visual specifications

- Dark background.
- Monochromatic gray or white logos.
- Authentic company logos and wordmarks.
- Consistent visual height.
- Natural logo proportions.
- Generous horizontal spacing.
- Logos vertically centered.
- Subtle separators are allowed.
- Smooth fade/masking at the left and right edges.
- No visible container cards.
- No unnecessary labels between logos.

The section may have a small understated label above the marquee, such as:

"COMPANIES I'VE WORKED WITH"

But the marquee itself must remain a single horizontal row.

## Animation specifications

Implement a seamless infinite animation.

Technical expectations:

- CSS transform-based animation.
- Linear timing function.
- Constant velocity.
- No pauses.
- No visible jumps.
- No blank gaps.
- No reset flicker.
- No layout shifts.

Duplicate the logo sequence internally to create a seamless infinite track.

Ensure that the duplicated sequences align perfectly.

The animation should feel like an endless horizontal roll.

Use CSS masking or gradients to softly reveal logos at the edges.

The marquee must remain a single line on mobile as well.

If the user has `prefers-reduced-motion` enabled, disable the automatic movement and provide a readable static or manually scrollable alternative.

## Logo assets

Use authentic official logo assets whenever possible.

Prioritize:

1. Official SVG logos.
2. Official brand resources.
3. Properly sourced vector assets.
4. Typographic wordmarks using the actual company names when official logos are unavailable.

Do not invent company marks.

Do not substitute unrelated icons.

Do not use low-quality raster screenshots.

Keep the logo component reusable:

`CompanyLogoMarquee.tsx`

# 5. ABOUT — ENGINEERING PHILOSOPHY

Create an editorial-style About section.

Suggested headline:

"HEY, I'M FABIO."

Suggested copy:

"I'm a software engineer passionate about building digital products that combine engineering excellence, thoughtful design and exceptional performance.

My strongest expertise lies in frontend engineering, where I work with modern frameworks and architectures to build applications that are fast, scalable, maintainable and accessible.

I also have full-stack experience, allowing me to understand the entire application lifecycle — from interface architecture to backend integration and infrastructure."

Highlight:

- Frontend engineering.
- Performance optimization.
- Software architecture.
- Full-stack experience.
- Technical leadership.

Use animated text reveals, carefully composed imagery and subtle parallax.

Do not create a fake portrait. Use an elegant placeholder until an actual photograph is available.

# 6. PERFORMANCE ENGINEERING — MY PRIMARY DIFFERENTIATOR

This is one of the most important sections of the entire portfolio.

I want application performance to be a central part of my professional identity.

Suggested headline:

"PERFORMANCE IS PART OF THE PRODUCT."

Supporting copy:

"I believe performance is a fundamental engineering decision, not a final optimization step.

From rendering strategies and architectural decisions to asset delivery and runtime efficiency, I focus on creating web applications that feel fast, responsive and reliable."

Create an expressive visual presentation of the following areas:

### Rendering and frontend architecture

- React.
- Next.js.
- Server Components.
- SSR, SSG and ISR.
- Rendering performance.
- State management.
- Component architecture.

### Performance optimization

- Core Web Vitals.
- LCP, INP and CLS.
- Code splitting.
- Dynamic imports.
- Lazy loading.
- Bundle optimization.
- Image optimization.
- Caching.
- Runtime performance.

### Product quality

- Accessibility.
- SEO.
- Responsive design.
- Observability.
- Analytics.
- User experience.

Use subtle technical diagrams, animated typography and purposeful interactions.

Do not create fake benchmark dashboards.

Do not fabricate:

- Lighthouse scores.
- Percentage improvements.
- Load times.
- Conversion increases.
- Traffic metrics.
- Performance results.

Only use real measurements when they exist in the project's verified source material or are provided explicitly.

# 7. PROFESSIONAL EXPERIENCE

Create an elegant professional experience section with strong visual hierarchy.

Use an editorial timeline or another creative layout that fits the design.

### James Tip

Role:

Frontend Engineer

Professional focus:

- Frontend development.
- Web applications integrated with the backend.
- Application performance.
- Modern frontend architecture from monolithic to micro-frontend.
- Engineering collaboration.

### Workana

Role:

Frontend Engineer

Professional focus:

- Frontend development.
- Large-scale web applications.
- Application performance.
- SEO.
- Modern frontend architecture.

### Stefanini Group

Role:

Senior Full Stack Engineer / Technical Lead

Professional focus:

- Technical leadership.
- Frontend engineering.
- E-commerce platform development.
- Design system architecture.
- Internal tooling.
- CMS-like editor development.
- Scalable applications.
- Engineering collaboration.

### Serasa Experian

Role:

Frontend Engineer

Professional focus:

- Frontend development.
- Large-scale web applications.
- Application performance.
- SEO.
- Modern frontend architecture.

### Alume

Role:

Full Stack Engineer

Professional focus:

- Full-stack application development.
- Frontend and backend integration.
- Modern web technologies.

Use accurate dates only when available in existing CV materials or project data.

Do not invent employment periods, achievements or performance metrics.

Use the company logo marquee for each company.

# 8. SELECTED PROJECTS

Build a visually impressive project showcase.

Projects should be treated as engineering case studies, not merely decorative portfolio cards.

Prioritize these real professional experiences:

### Project 01 — Unified E-commerce Platform

Present the engineering challenges involved in modern e-commerce applications.

Emphasize:

- Frontend architecture.
- Performance.
- Scalability.
- User experience.
- Modern React and Next.js development.

### Project 02 — Design System

Present the development of an internal design system.

Emphasize:

- Reusable components.
- Consistency.
- Accessibility.
- Maintainability.
- Developer experience.
- Component architecture.

### Project 03 — Headless CMS-like Editor

Present the development of a visual content editor.

Emphasize:

- Interactive interfaces.
- Reusable modules.
- Frontend architecture.
- Complex UI state.
- Product engineering.

Each case study should contain:

- Project title.
- Overview.
- Problem or challenge.
- Engineering approach.
- My contributions.
- Technology stack.
- Visual presentation.

Use real screenshots when available.

Where screenshots are unavailable, use clearly illustrative visuals that do not pretend to be actual production screenshots.

Never invent client identities, confidential information or project outcomes.

# 9. TECHNICAL EXPERTISE

Present my stack in a refined visual layout.

Avoid a boring wall of badges or technology cards.

Organize it into categories:

### Frontend — Primary Specialization

- React.
- Next.js.
- TypeScript.
- JavaScript.
- Tailwind CSS.
- Shadcn/UI.
- React Hook Form.
- Zod.
- Emotion.
- Styled Components.

### Backend

- Node.js.
- PostgreSQL.
- MongoDB.
- Prisma.

### Testing and Quality

- Jest.
- React Testing Library.
- Playwright.
- Vitest.
- Cypress.

### Cloud and Infrastructure

- AWS.
- Docker.
- CI/CD.
- Vercel.
- Render.

### Observability and Product Analytics

- Datadog.
- Splunk.
- Google Tag Manager.
- Meta Pixel.
- TikTok Pixel.

### Engineering Practices

- Frontend Architecture.
- Design Systems.
- Application Performance.
- Core Web Vitals.
- SEO.
- Accessibility.
- Technical Leadership.

The visual hierarchy must clearly emphasize frontend engineering and performance.

Backend should be represented as an additional strength.

# 10. CONTACT — STRONG CLOSING

Create a final section that feels like a natural conclusion to the visual experience.

Suggested headline:

"LET'S BUILD SOMETHING
EXCEPTIONAL."

Supporting copy:

"Interested in building high-performance digital products and solving meaningful engineering challenges? Let's connect."

Include:

- Email.
- LinkedIn.
- GitHub.
- Resume.

Retrieve actual contact details and profile links from existing project configuration or supplied CV materials.

If unavailable, use clearly defined editable placeholders.

Never invent contact information.

# 11. MOTION DESIGN SYSTEM

The animations are a fundamental part of the experience.

Prioritize quality over quantity.

Use a consistent motion language throughout the website.

Potential interactions:

- Hero typography entrance.
- Word-by-word text reveals.
- Scroll-triggered section transitions.
- Image clipping and reveal effects.
- Subtle parallax.
- Background depth.
- Cursor-responsive details.
- Project hover interactions.
- Animated navigation.
- Smooth logo marquee.

Preferred tools:

- GSAP.
- GSAP ScrollTrigger.
- CSS animations.
- React Three Fiber when justified.
- Framer Motion only when already available or when it provides a clear advantage.

Do not install multiple overlapping animation frameworks without a reason.

Avoid scroll hijacking and excessive scroll smoothing.

Keep motion fluid, refined and purposeful.

Respect `prefers-reduced-motion`.

# 12. TECHNICAL ARCHITECTURE

First, inspect the existing codebase.

Understand:

- Framework version.
- Application structure.
- Dependencies.
- Styling system.
- Existing design system.
- Existing components.
- Build scripts.
- Lint and test configuration.

Preserve useful existing architecture.

Do not replace the entire project unnecessarily.

Preferred technologies:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- GSAP.
- React Three Fiber when needed.

Implementation principles:

- Server Components by default.
- Client Components only when interaction requires them.
- Reusable and maintainable components.
- Strong TypeScript typing.
- Semantic HTML.
- Accessible navigation.
- Optimized asset delivery.
- SEO metadata.
- Open Graph metadata.
- Proper font optimization.
- Sensible lazy loading.

Centralize editable portfolio content into structured data files rather than scattering text throughout components.

Suggested components:

- `Hero`
- `CompanyLogoMarquee`
- `About`
- `PerformanceEngineering`
- `Experience`
- `SelectedProjects`
- `TechnicalExpertise`
- `Contact`
- `Navigation`

Organize the project according to its existing conventions.

# 13. PERFORMANCE IS NON-NEGOTIABLE

The portfolio itself must demonstrate the engineering quality it claims to represent.

Do not sacrifice runtime performance for visual effects.

Priorities:

- Excellent LCP.
- Low CLS.
- Responsive interactions and good INP.
- Optimized fonts.
- Efficient JavaScript delivery.
- Minimal unnecessary client-side hydration.
- Optimized images.
- Lazy loading of noncritical visual assets.
- Cleanup of animation instances and event listeners.
- No memory leaks.
- No expensive continuous computations without justification.

For Three.js and WebGL:

- Use dynamic imports.
- Avoid rendering when not visible.
- Limit unnecessary frame updates.
- Provide static fallbacks.
- Consider device capability.
- Disable nonessential effects on low-end devices.

Avoid unnecessary animation work when the page is idle.

Do not use a loading screen to artificially delay access to the website.

The first meaningful content must appear quickly.

# 14. RESPONSIVE EXPERIENCE

Design intentionally for:

- 1440px desktop.
- 1280px desktop.
- 1024px tablet.
- 768px tablet.
- 390px mobile.

Do not simply shrink desktop components.

Reconsider:

- Typography scales.
- Hero composition.
- 3D interactions.
- Navigation.
- Project presentations.
- Logo marquee sizing.
- Scroll animations.

No horizontal page overflow.

The company marquee must remain one single horizontal row at every breakpoint.

# 15. VISUAL QUALITY CONTROL

Before considering the work finished, run a visual review.

Inspect the actual rendered website, preferably using Cursor's browser capabilities.

Check:

- Hero composition.
- Typography consistency.
- Section transitions.
- Animation timing.
- Marquee continuity.
- Logo quality.
- Visual hierarchy.
- Mobile experience.
- Spacing.
- Accessibility.
- Performance.

Do not rely only on reading the source code.

Make visual corrections after inspecting the rendered result.

# 16. FINAL ACCEPTANCE CRITERIA

The implementation is complete only when:

1. The portfolio has a distinctive visual identity.
2. The experience captures the visual sophistication of the Giatsidis reference without copying it.
3. The hero immediately communicates Senior Full Stack Engineer and frontend-heavy specialization.
4. Application performance is a central professional differentiator.
5. The company marquee is a single continuous horizontal line.
6. The marquee contains the four requested companies and authentic logos wherever available.
7. The marquee loops seamlessly without gaps or jumps.
8. All sections have functional layouts and interactions.
9. Projects and career information remain factually accurate.
10. The design works on desktop and mobile.
11. Accessibility and reduced-motion preferences are respected.
12. No unnecessary dependencies or performance-heavy effects have been introduced.
13. The build and available lint/test checks pass.
14. The rendered website has been visually inspected and refined.

# 17. DELIVERY REPORT

At the end, provide:

- Summary of the design direction.
- Components created.
- Architecture decisions.
- Dependencies added, if any.
- Animations implemented.
- Performance decisions.
- Responsive decisions.
- Tests and build results.
- Known limitations or placeholders.
- Independent reviewer's assessment and how its feedback was incorporated.

Do not claim Lighthouse improvements or test results that were not actually measured.

---

# FINAL CREATIVE DIRECTION

I want a portfolio that makes someone stop scrolling.

The visual impact should communicate creativity, while the content communicates senior-level engineering expertise.

It must combine the immersive visual quality of Evangelos Giatsidis, the professional credibility of Builder.io's brand presentation and my own identity as a frontend-heavy Senior Full Stack Engineer specializing in high-performance applications.

**Build an original experience. Be ambitious with the design, disciplined with the engineering and uncompromising with performance.**
