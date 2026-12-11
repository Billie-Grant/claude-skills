---
name: standout-web-design
description: >-
  Design and build websites that look distinctive, load fast, work for people with
  disabilities, and fit phones first. It steers away from the generic "AI-generated"
  look (purple gradients, glassy cards, Inter or Roboto fonts, a centered hero with
  three matching cards). Use it whenever you build or restyle a website, landing page,
  or web interface, or when a draft "looks like every other AI site." It combines
  Anthropic's published frontend-aesthetics guidance, research-backed principles of
  visitor trust, firm speed and accessibility limits, and a repeatable build process.
---

# Standout Web Design

> Build sites people remember. Keep them fast and accessible. Do not let them look
> AI-generated. This skill turns "make it distinctive" from a feeling into a checklist.

## When to use this
Use it for any website, landing page, marketing page, or web interface you build or
restyle. It matters most when a draft "looks like every other AI site," or when the
business needs to stand apart from its competitors. For current standards, check the
primary sources named in each section below (W3C for WCAG 2.2, web.dev for Core Web
Vitals, MDN for HTML and CSS).

## The core problem: why AI sites all look alike
Anthropic's cookbook entry "Prompting for frontend aesthetics" names the cause. It says
models "converge toward generic, 'on distribution' outputs," and that in frontend design
this produces what users call the "AI slop" aesthetic. Left alone, every design choice
drifts to the average. The fix is to steer four separate areas on purpose, and to say out
loud which default you are rejecting.
(Source: platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics)

**Common signs of the "AI look" to avoid:**
- Fonts: Inter, Roboto, Arial, Open Sans, Lato, and default system fonts. (The cookbook
  lists these as overused.)
- Color: purple gradients, especially on white. Timid palettes where every color gets
  equal weight. (The cookbook names purple gradients on white backgrounds as a cliche.)
- Layout: a centered text hero above three identical feature cards. Heavily rounded
  corners on everything. Faint drop shadows on everything. (Common craft observation,
  not from the cookbook.)
- Copy: filler words such as "Empower," "Unlock," "Seamless," and "Elevate." (Common craft
  observation, not from the cookbook.)

> **How sure is this?** The four-area method, the trust principles, and the speed and
> accessibility limits below come from named primary sources. The lists of "AI look"
> layouts and filler words, and the trend advice later on, are widely shared craft
> opinion, not proven fact. Treat those as informed judgment to test, not as rules.

## The four areas to steer on purpose
These four areas come from the same Anthropic cookbook entry. Short quotes are marked
with quotation marks. Everything else is a summary in plain words.

1. **Typography.** The cookbook says: "Avoid generic fonts like Arial and Inter". Pick one
   distinctive typeface and use it with confidence. Pair fonts that contrast strongly, such
   as a display face with a monospace face, or a serif with a geometric sans serif. Use big
   jumps, not small ones: "100/200 weight vs 800/900, not 400 vs 600. Size jumps of 3x+,
   not 1.5x." The cookbook suggests options by mood, for example:
   - Editorial: Playfair Display, Crimson Pro, Fraunces.
   - Technical: IBM Plex family, Source Sans 3.
   - Startup: Clash Display, Satoshi, Cabinet Grotesk.
   - Code: JetBrains Mono, Fira Code.
   - Distinctive: Bricolage Grotesque, Obviously, Newsreader.

   Watch out: even popular "escape" fonts get overused when everyone reaches for the same
   few picks. Push past the obvious alternative too.
2. **Color and theme.** Commit to one clear look. In the cookbook's words: "Dominant colors
   with sharp accents outperform timid, evenly-distributed palettes." One main color plus
   one sharp accent beats a mix of equal colors. For ideas, the cookbook points to code
   editor color themes and cultural styles rather than the usual tech palette.
3. **Motion.** Spend motion on one big moment. The cookbook says "one well-orchestrated page
   load with staggered reveals (animation-delay) creates more delight than scattered
   micro-interactions." Use CSS alone where you can. Always respect the visitor's
   reduced-motion setting (`prefers-reduced-motion`).
4. **Backgrounds.** The cookbook says: "Create atmosphere and depth rather than defaulting to
   solid colors." Layer CSS gradients, use geometric patterns, or add effects that fit the
   overall look. Avoid a plain flat fill.

Three habits make this stick. The cookbook describes all three:
(a) give each of the four areas its own direction;
(b) point to a real source of inspiration, such as a code editor theme or a print style,
instead of saying "make it modern";
(c) name the default you are rejecting.

## Lasting principles of visitor trust
These do not go out of style. Anchor to them, not to trends.

- **First impressions are fast and they stick.** Nielsen Norman Group (NN/g) reports that a
  judgment about looks is made "as early as 50 milliseconds into visiting a site" and
  "rarely changes if you give people more time." Your opening screen gets one chance.
- **Attractive feels easier to use.** NN/g calls this the aesthetic-usability effect: people
  see attractive products as more usable, and forgive small problems (not large ones).
  Polish reads as competence. A buyer may judge your work by your website.
- **Credibility starts with looks, then must be earned.** The Stanford Web Credibility
  Project (B.J. Fogg's lab) based its 10 guidelines on "three years of research that
  included over 4,500 people." It found that "people quickly evaluate a site by visual
  design alone." Its guidelines include: show that a real organization stands behind the
  site, highlight expertise, make it easy to contact you, look professional, update content
  often, avoid errors, and use restraint with promotional content (guideline 9).
- **Design for three levels of feeling.** Don Norman's book *Emotional Design* describes
  three levels: visceral (the first look), behavioral (using it), and reflective (the story
  people tell themselves about choosing you). Design for all three.
- **Less is more.** Jakob Nielsen's usability heuristic #8, "Aesthetic and minimalist
  design," says every extra element competes with the important ones. Remove what does not
  serve the main message. Clear beats clever.
- **Trust signals: a few help, too many hurt.** Following Stanford guideline 9, show proof
  where the visitor makes the decision. Do not cover the page with badges.
- **Voice affects trust.** NN/g describes four dimensions of tone of voice: formal vs.
  casual, serious vs. funny, respectful vs. irreverent, and matter-of-fact vs. enthusiastic.
  In NN/g's tone study, casual, conversational, and moderately enthusiastic tones did best
  overall. They felt friendlier in every test pair and more trustworthy in three of four.
  In one test (auto insurance) a playful tone lowered trust. So set your voice on purpose,
  test it with your audience, and keep it consistent.

## Firm limits (a distinctive site that is slow or inaccessible has failed)

**Speed: Core Web Vitals** (web.dev; measure the 75th percentile of real page loads,
separately for mobile and desktop):
- Largest Contentful Paint (LCP): 2.5 seconds or less.
- Interaction to Next Paint (INP): 200 milliseconds or less. INP replaced First Input
  Delay as a Core Web Vital in 2024.
- Cumulative Layout Shift (CLS): 0.1 or less.
- Budget rules of thumb (craft targets, not official thresholds): keep the resources
  needed for the first view small (a common target is about 170 KB compressed), and aim
  for a Lighthouse performance score of 85 or higher.
- Enforce it with a tool, not memory. For example, run Lighthouse CI with assertions in
  your build pipeline so a slowdown fails the build.

**Accessibility: WCAG 2.2 Level AA** (W3C; check exact wording at w3.org/TR/WCAG22/):
- Contrast: 4.5 to 1 for normal text. 3 to 1 for large text (18 point, or 14 point bold)
  and for interface parts such as buttons and form borders (success criteria 1.4.3 and
  1.4.11). Calculate contrast with a tool. Never guess by eye.
- Focus: keyboard focus must be visible (2.4.7, AA) and must not be completely hidden behind
  other content (2.4.11, AA). A strong, high-contrast focus ring is good practice. The exact
  focus-appearance math (2.4.13) is AAA, so it is not required for AA.
- Target size: pointer targets at least 24 by 24 CSS pixels (2.5.8, AA).
- Motion: honor `prefers-reduced-motion`. Reduce or replace large motion such as
  parallax, zoom, and slide effects. Do not remove all feedback. Success criterion 2.2.2
  (Pause, Stop, Hide) is Level A, so it applies at AA. Criterion 2.3.3 (Animation from
  Interactions) is AAA.
- Structure: use real landmarks, one `<h1>`, headings in logical order, a skip link, and
  alt text on meaningful images.

**Phones first** (MDN and web.dev):
- Always include `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Write the phone layout as the default styles. Use `min-width` media queries to add
  layout for larger screens.
- Make images flexible (`max-width: 100%`). Use responsive images in HTML (`srcset`,
  `sizes`, `<picture>`), not JavaScript.
- There is no official list of breakpoints. Let the content decide where layouts change.
  Use fluid sizing with `clamp()`. The Utopia method (utopia.fyi) builds type and spacing
  scales that grow smoothly between a small and a large screen size. Container queries work
  in all major browsers since early 2023.

**Video without the weight: the YouTube "facade"** (Google's Lighthouse documents this
pattern in its audit on lazy loading third-party resources with facades):
- Do not place a raw YouTube `<iframe>` on page load. It pulls in a large amount of
  script whether or not anyone presses play.
- Show a static poster image with a play button instead. Load the real player from
  `youtube-nocookie.com` only when the visitor clicks. You can write this in a few lines
  of plain JavaScript, or use Paul Irish's open-source `lite-youtube-embed`.
- For media further down the page, use `loading="lazy"`. Never lazy-load the main hero
  image. Always set width and height, or `aspect-ratio`, so the layout does not jump.

## Stay ahead of trends
Copying this year's award winners makes you next year's cliche. Watch the early signals:
- **New browser features are the real early signal.** Follow web.dev's monthly "New to the
  web platform" posts, MDN's Baseline labels (is a feature safe to ship yet?), and the
  yearly State of CSS and State of JS surveys. New CSS features (container queries,
  `:has()`, scroll-driven animations, view transitions, `oklch()` and wide-gamut color)
  allow looks that competitors cannot build yet.
- **Award galleries** such as Awwwards show where design studios are heading. They lean
  toward bold, experimental work that is often not accessible or fast. Use them for
  direction, not for copying.
- **Lasting change vs. fad.** A shift backed by a new browser feature or a proven usability
  gain will last. A pure visual fashion (a certain gradient, a mascot style) is a fad.
  Build on the first. Use the second as light seasoning.

## The repeatable process
Positioning, then mood board, then design tokens, then voice, then components, then
motion, then the audit.

1. **Positioning.** Write one sentence: who the site is for, the one job it does, and why
   a visitor should pick you over the default choice. Name the one feeling the visitor
   should have. That feeling guides every choice below.
2. **Mood board.** Gather 5 to 10 real references from outside the usual tech look: print,
   magazines, packaging, a code editor theme, a place. This turns positioning into a visual
   direction before anyone writes code.
3. **Design tokens.** Save the identity as named CSS custom properties: color (one main
   color plus one sharp accent, with every text and background pair checked for AA
   contrast), a fluid type scale (a dramatic ratio plus one distinctive display face), a
   spacing scale, corner radius, and a motion scale. Organize them in three layers: raw
   values, then meanings (such as "text" or "accent"), then component settings.
4. **Voice.** Write the headline, the main button text, and one line of proof in your
   chosen voice. Cut filler. Use concrete sentences. Voice builds trust. It is not
   decoration.
5. **Components.** Build from the tokens. Break at least one AI default on purpose. For
   example: an uneven grid instead of a centered hero; a numbered editorial list instead of
   three identical cards; nearly square corners; borders and color instead of drop shadows.
6. **Motion layer.** Add one planned page-load reveal, staggered with `animation-delay`.
   Respect `prefers-reduced-motion`. Animate only `transform` and `opacity`, which browsers
   can animate smoothly.
7. **Speed and accessibility audit.** Run Lighthouse (aim for performance 85 or higher and
   accessibility 100). Check the Core Web Vitals limits. Check contrast on every color
   pair. Use the whole site with a keyboard only. Turn on reduced motion and check again.
   Nothing ships until this passes. If the site handles logins, payments, or personal
   data, get a security review before launch.

## How much to stand out
- **High-stakes pages** (home page, core brand, sales pages): stand out fully. A generic
  look here tells a careful buyer you did not try.
- **Low-stakes pages** (a one-off campaign or waitlist page): a close-enough match to your
  brand is fine (a rule of thumb is about 70 percent). Speed matters more here.
- Let AI draft the grid and the scaffolding. Then apply real brand judgment. Treat the
  first AI draft as a starting point for discussion, not as finished work.

## Good habits for every build
- **Security first.** Do not add outside requests you do not need. In production, host your
  own font files (for example, local `woff2` files) instead of linking to a font service,
  and set a strict Content Security Policy. Never put passwords, keys, or other secrets in
  your code.
- **Keep brands separate.** If you run more than one business, give each its own look. Do
  not let one brand's colors and fonts leak into another's site.
- **Check every claim before you publish.** Any statistic, testimonial, "trusted by" logo,
  or result you show must be true and backed by evidence. Follow the advertising rules for
  your country and industry. Some fields, such as real estate, finance, and health, have
  extra disclosure rules.
- **Accessibility is part of "done."** Treat WCAG 2.2 AA as a requirement, not a bonus.

## Credits
- Anthropic, "Prompting for frontend aesthetics," Claude Cookbook (by Prithvi Rajasekaran,
  published October 21, 2025):
  https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
  Its source notebook is in the anthropics/claude-cookbooks repository on GitHub, which
  carries the MIT License (Copyright (c) 2023 Anthropic). Short quotes above are marked
  with quotation marks. This skill is not affiliated with or endorsed by Anthropic.
  That repository's MIT notice is reproduced in `NOTICE.md` in this folder.
- Other sources cited in summary: Nielsen Norman Group, the Stanford Web Credibility
  Project, Don Norman, web.dev and Google Lighthouse, the W3C (WCAG 2.2), MDN Web Docs,
  Utopia (utopia.fyi), and Paul Irish's lite-youtube-embed.
