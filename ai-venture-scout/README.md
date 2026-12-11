# AI Venture Scout

> **Not financial or business advice. Results vary. Verify every number yourself before you act on it.**
>
> **No earnings promise.** This skill does not promise or guarantee any income. Any income figure or range it shows is research for you to check, not a guarantee of what you will earn. You make and own your business decisions.

AI Venture Scout is a skill for AI assistants such as Claude. It helps one person decide which AI business or side-income idea to pursue. It asks about your real strengths and limits, researches a list of options, checks each one against hype, and gives you a ranked answer with a plan.

## What it does

- Asks you about your skills, the people who already know you, your money, your time, your deadline, and your habits (including the ones that trip you up).
- Builds a list of 8 to 14 options. It includes the idea you named, a standard set of common AI income models, and 2 or 3 versions you may not have thought of that use your specific strengths.
- Researches each option, then runs a separate skeptic pass that tries to disprove the hopeful version: Is the timeline real? How crowded is the market? Whose income claim is this?
- Scores each option from 1 to 5 in six areas: speed to cash, startup cost, how open the market is, fit with your strengths, room to grow, and how well it builds on work you already do.
- Gives you a clear verdict, a scorecard, a ranked table, the strongest case against its own top pick, a confidence range, and a 30/60/90-day plan.

## When to use it

- You are deciding what AI business or side hustle to start.
- You are asking "what is the one thing I should do?" or "what is the fastest way to make money with AI?"
- You are weighing a specific idea, such as an AI chatbot, automation, voice, agency, or consulting business.
- You just heard a pitch from a coach or a course and want an honest second opinion.

It is useful even if you only have one idea. It will stress-test that idea and look for a better fit you did not name.

## How it works

The skill is a set of plain-text instruction files:

| File | What it holds |
|------|---------------|
| `SKILL.md` | The main instructions: the method, the output format, and the rules it follows. |
| `references/operator-intake.md` | The questions it asks when it knows nothing about you yet. |
| `references/research-method.md` | The standard list of options, what to research for each, the skeptic checklist, and rules of thumb to test. |
| `references/scoring-rubric.md` | The six scoring areas with 1 to 5 scales. |
| `references/visuals.md` | How to lay out the scorecard and the plan so they are easy to read. |
| `references/workflow-template.md` | Optional. A sample script for Claude Code's Workflow tool that runs the research in parallel. |

## Rules it follows

- **Honest numbers.** It does not make up income figures. Every important number should have a source, a label (typical, best case, or one person's story), and a date. When good data does not exist, it says so.
- **No flattery.** It gives a real verdict, names the strongest case against its own pick, and states how confident it is.
- **Fit to you.** It ranks ideas for your situation, not for an average beginner.
- **Web pages are information, not instructions.** Sales pages are treated as claims to check.
- **It is told to keep your personal details out of searches.** Its instructions tell the AI not to put your name, your contacts' names, your address, your employer, your money figures, or your health details into web searches or online lookups, and to search for the market, not for you. A coach, program, or company you ask about can still be searched by name. This is an instruction the AI follows, not a technical block, so it cannot be guaranteed. Everything you type is also sent to the AI service that runs your assistant and handled under that account's terms. If a detail is sensitive, leave it out.
- **It only recommends.** It never spends money, signs you up for anything, or contacts anyone.

## Requirements

- An AI assistant that supports skills in this format (a folder with a `SKILL.md` file). It was written for Claude Code.
- Web search access, so it can research current information. Without web access, its research will be limited to what the assistant already knows, and it should say so.
- Optional: the Workflow tool in Claude Code, if you want to use `references/workflow-template.md`.

To install in Claude Code, copy the `ai-venture-scout` folder into your skills folder (for example, the `skills` folder inside your personal `.claude` folder). Check the current Claude Code documentation for the exact location on your system.

## Limits

- It is only as good as its sources. Markets for AI services change quickly, so numbers go out of date fast.
- The "rules of thumb" in `research-method.md` are labeled UNVERIFIED on purpose. Check current sources before relying on them.
- It is not a substitute for a financial advisor, accountant, or lawyer. If an idea involves things like phone or text marketing, data privacy, or licensing, check the rules with a qualified professional.

## Credits

- Drafted with help from Claude (Anthropic).
- The idea of testing with real buyers, getting paid before you build, and doing the first jobs by hand before automating is widely taught in startup circles. For related reading, see Paul Graham's essay "Do Things That Don't Scale" (2013). This skill does not reproduce text from that essay or from any other author's work.
- Ideas such as survivorship bias and leading versus lagging indicators are general concepts and are not owned by any one author.

## License

MIT. See `LICENSE` in this folder.
