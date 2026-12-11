# Secure Build Review

A security checklist you run on something you built, before you call it done.

> **Important.** This skill is a checklist-based aid. It helps you catch common security mistakes. It is **not** a substitute for a professional security audit or a penetration test. If your project holds sensitive data, handles money, or serves many people, have a qualified professional review it too. Use this skill only on systems you own, or that you have written permission to review.
>
> **No warranty, no certification.** This skill is provided as is, with no warranty of any kind. It does not certify compliance with any law, regulation, or standard (for example PCI DSS, SOC 2, HIPAA, or GDPR). You remain responsible for the security of what you build and run.

## What it is

A skill for Claude Code. It guides the AI through a careful, skeptical review of your own work. It looks at:
- where outside data ends up in your system,
- every page, screen, and email a person can read,
- three kinds of risk: the web page, the server and its data, and privacy and abuse.

It scores each finding High, Medium, or Low. It ends with a plain-language report that says honestly what risk remains.

## How it works

1. **Map where outside data lands.** It lists every place hostile input could end up, such as a database, a spreadsheet, or an email.
2. **List every surface.** It lists every page, screen, email, and form text a person can read, so nothing gets skipped.
3. **Review through three lenses.** Web page, server and data, and privacy and abuse.
4. **Score and report.** Each finding gets a severity and a proposed fix. The report names what the owner must do and what risk remains.

**Two modes:**
- **Report-only (the default).** It finds problems and proposes fixes. It does not change your files. You get this mode unless you ask for the other one.
- **Self-check (only when you ask).** It may apply fixes as you build. It always ends with a clear "self-check only, not a release approval" banner.

**A simple workflow it fits into:** one builder, one independent reviewer, and one person who approves the release. If you work alone, do the three roles as separate steps, and start the review in a fresh session.

## When to use it

Use it after you build or change anything that:
- takes input from outside (forms, uploads, webhooks, content read from the web or email),
- handles personal data, passwords, or keys,
- sends email or messages, or saves data somewhere,
- can be reached from the internet,
- or connects to an outside service or a new library.

It is useful for small business owners, solo builders, and anyone learning to build with AI who wants a repeatable safety habit.

## How to install

Copy the `secure-build-review` folder into your Claude Code skills folder. Personal skills go in `~/.claude/skills/`. Skills for one project go in `.claude/skills/` inside that project. (Paths from the Claude Code skills documentation, https://code.claude.com/docs/en/skills, checked December 2026.) Then ask Claude something like: "Run a secure build review on this project."

## Credits

- **The "lethal trifecta" idea** comes from Simon Willison, "The lethal trifecta for AI agents: private data, untrusted content, and external communication" (June 16, 2025): https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/. This skill adapts it. Its third leg is broader: any outbound or consequential action, not only external communication.
- **Prompt injection research cited in the skill:** Qiusi Zhan, Richard Fang, Henil Shalin Panchal, and Daniel Kang, "Adaptive Attacks Break Defenses Against Indirect Prompt Injection Attacks on LLM Agents," arXiv:2503.00061 (2025): https://arxiv.org/abs/2503.00061.
- **Spreadsheet formula injection:** the list of risky leading characters and the leading-apostrophe method are based on the OWASP community page "CSV Injection": https://community.owasp.org/attacks/CSV_Injection.
- **Further reading (not a claim of alignment):** the OWASP Top 10 for LLM Applications, including its prompt injection entry: https://genai.owasp.org/llmrisk/llm01-prompt-injection/. This skill does not reproduce any OWASP text and is not certified against any OWASP standard.

## License

MIT. See `LICENSE` in this folder.
