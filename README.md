# Claude Skills

A small collection of skills for Claude, written to help people and small businesses use AI in ways that actually work. Each one was checked with AI-assisted reviews. None was reviewed by a professional auditor or attorney.

A **skill** is a folder of plain-text instructions that teaches an AI assistant how to do one job well. You copy the folder into your skills folder, and Claude can use it. Every skill here has its own README that explains what it is, how it works, and who deserves credit.

## The skills

| Skill | What it does |
|---|---|
| [Digital Thought Partner](digital-thought-partner/) | Helps an AI become an honest thought partner for one specific person. It learns how you think, tells you the truth, and keeps notes so it gets better over time. English and Brazilian Portuguese. |
| [Clarity](clarity/) | A short interview that turns a fuzzy want into one clear goal and one first step you can take this week. |
| [Clarity to Plan](clarity-to-plan/) | Guides you from "I'm not sure what I want" to a real plan, in order: get clear, do the first step, then plan. It uses Clarity and some skills by Matt Pocock (see Credits). |
| [AI Venture Scout](ai-venture-scout/) | Helps one person weigh AI business and side-income ideas against their real strengths and limits, with a check against hype. Not business or financial advice. |
| [Standout Web Design](standout-web-design/) | Helps an AI build websites that look like your business, not like every other AI-made site, and that stay fast and usable for everyone. |
| [Secure Build Review](secure-build-review/) | A security checklist to run on something you built before you call it done. It is an aid, not a professional audit. |
| [Brand Name Scout](brand-name-scout/) | Helps you come up with names, screen out obvious problems early, and prepare a packet for a trademark attorney. A preliminary screen only, not legal advice. |

## How to install a skill

1. Download or copy the skill's folder.
2. Put it in your Claude Code skills folder:
   - Mac and Linux: `~/.claude/skills/<skill-name>/`
   - Windows: `%USERPROFILE%\.claude\skills\<skill-name>\`
3. Start Claude and ask for the skill by name, or describe what you want to do.

On claude.ai, skills are uploaded as a zip file instead. See Anthropic's help pages for the steps.

## Read a skill before you install it

A skill is a set of instructions your AI will follow. Treat it like a program: open the files and read them first. Some of these skills save notes or result files in your working folder as part of the job, and some run web searches or look-ups over the internet. Digital Thought Partner does the most: with your approval it writes a personal instructions file (`~/.claude/CLAUDE.md`) and memory notes, and it makes a dated backup and asks first before it touches a file that already exists. None of them is written to send messages, post, buy, or sign up for anything on its own. These are instructions the AI follows, not technical locks. Check that for yourself, and only install skills from sources you trust.

## Please note

- These skills are tools for thinking and organizing. They do not give legal, medical, financial, or security-audit advice, and they are not therapy.
- Each skill is provided as is, with no warranty. Laws, websites, and tools change.
- Some skills involve personal topics. If you or someone you know is in crisis, call or text 988 in the United States, call 188 in Brazil (CVV), or contact your local emergency number.

## Credits

Each skill's README lists its own credits. The main ones:

- **Matt Pocock.** Clarity to Plan relies on his MIT-licensed skills (https://github.com/mattpocock/skills). They are not copied into this repository. You install them from his repository. Clarity also borrows one idea from his wayfinder skill; nothing of his is copied.
- **Anthropic.** Standout Web Design quotes a few short lines from Anthropic's published guide "Prompting for frontend aesthetics". The notice is in that skill's `NOTICE.md`.
- **Dean Graziosi.** The "7 Levels Deep" interview exercise used in Digital Thought Partner and Clarity is described in his book *Millionaire Success Habits*. Attribution is not independently verified. The explanations and examples here are original, and no passage from the book is reproduced.
- Skills were written with the help of Claude, made by Anthropic.

This repository is not affiliated with or endorsed by Anthropic, Microsoft, or any other company, organization, or person named in it.

## License

MIT. See [LICENSE](LICENSE).

Third-party material keeps its own license. See `standout-web-design/NOTICE.md`.
