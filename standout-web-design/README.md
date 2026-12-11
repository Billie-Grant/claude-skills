# Standout Web Design

A Claude Code skill that helps an AI build websites that look like your business, not
like every other AI-made site. It also keeps those sites fast, easy to use on a phone, and
usable by people with disabilities.

## What it is
When you ask an AI to "make a website," it tends to pick the most average choices: the
same fonts, purple gradients, a centered headline, and three matching boxes. People have
started to recognize that look. This skill gives the AI a checklist so it makes deliberate
choices instead.

The skill itself is one file, `SKILL.md`. The folder also holds this README, `LICENSE` (the MIT license) and `NOTICE.md` (a third-party notice). It has no code, no scripts, and makes no outside calls.

## How it works
The skill walks the AI through four things:

1. **Four design areas to steer on purpose:** fonts, color, motion, and backgrounds. This
   part summarizes, with short marked quotes, Anthropic's published cookbook entry
   "Prompting for frontend aesthetics."
2. **Lasting principles of visitor trust**, from sources such as Nielsen Norman Group and
   the Stanford Web Credibility Project. Example: visitors judge a site's looks in about a
   twentieth of a second, and that judgment rarely changes.
3. **Firm limits** the site must meet: Google's Core Web Vitals for speed, WCAG 2.2 Level
   AA for accessibility, and phone-first layout.
4. **A 7-step process:** positioning, mood board, design tokens, voice, components, motion,
   and a final speed and accessibility check.

It also labels which advice is backed by research and which is craft opinion, so you know
what to test.

## When to use it
- You are building or redesigning a website, landing page, or sales page.
- A draft "looks like every other AI site."
- You want your small business site to feel like you, and still load fast and pass
  accessibility checks.

## How to install
Copy the `standout-web-design` folder into your Claude Code skills folder
(`~/.claude/skills/` for your user, or `.claude/skills/` inside a project). Claude Code
loads it when a task matches the description at the top of `SKILL.md`. You can also ask
for it by name.

## What it does not do
- It does not replace an accessibility audit by a person, or testing with real users.
- It does not give legal advice. Check advertising and disclosure rules for your industry
  before you publish claims or testimonials.
- Standards change. Check the WCAG and Core Web Vitals numbers against the live sources
  before you rely on them.

## Credits
- **Anthropic**, "Prompting for frontend aesthetics," Claude Cookbook, by Prithvi
  Rajasekaran, published October 21, 2025:
  https://platform.claude.com/cookbook/coding-prompting-for-frontend-aesthetics
  The source notebook lives in the
  [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) repository,
  which is under the MIT License (Copyright (c) 2023 Anthropic). This skill quotes a few
  short lines from it, marked with quotation marks, and summarizes the rest in its own
  words. This skill is not made by, affiliated with, or endorsed by Anthropic. That
  repository's MIT notice is reproduced in `NOTICE.md` in this folder.
- Principles and standards cited in summary: Nielsen Norman Group, the Stanford Web
  Credibility Project (B.J. Fogg), Don Norman's *Emotional Design*, web.dev and Google
  Lighthouse, the W3C (WCAG 2.2), MDN Web Docs, Utopia (utopia.fyi), and Paul Irish's
  lite-youtube-embed.

## License
MIT. See `LICENSE` in this folder. The quoted Anthropic text keeps its own MIT notice, in `NOTICE.md`.
