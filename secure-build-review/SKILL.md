---
name: secure-build-review
description: "A checklist-based security review to run on something you built before you call it done. Use after building or meaningfully changing a script, app, web form, automation, or integration that takes input from outside, handles personal data or passwords and keys, sends email or messages, saves data somewhere, or can be reached from the internet. By default it is report-only: it lists findings by severity and proposes fixes, and it does not change any code. It applies fixes only when the user clearly asks for self-check mode. It ends with a plain-language summary and an honest statement of the risk that remains. It is a review aid, not a professional security audit."
---

# Secure Build Review

> **Please read first.** This skill is a checklist-based aid. It helps you catch common security mistakes in things you build. It is **not** a substitute for a professional security audit or a penetration test. If your system holds sensitive data, handles money, or serves many people, have a qualified professional review it as well.
>
> **Scope.** Use this skill only on systems you own, or that you have written permission to review. It works by reading code, settings, and text, and by reasoning about them. It does not attack anything, and it should never be pointed at someone else's live system.
>
> **No warranty, no certification.** This skill is provided as is, with no warranty of any kind. It does not certify compliance with any law, regulation, or standard (for example PCI DSS, SOC 2, HIPAA, or GDPR). You remain responsible for the security of what you build and run.

## Modes (read this before you start)

This skill has two modes.

- **Report-only mode (the default).** If the user did not name a mode, you are in report-only mode. Find problems and propose fixes as suggested changes. **Do not edit any files.** A person decides which fixes to apply.
- **Self-check mode (only when asked).** Use this only when the user clearly asks for it, for example: "Run secure-build-review in self-check mode and fix what you find." This mode is for quick checks while you are still building. You may apply code fixes directly. You must end with the self-check banner shown in *Output format*.

**Neither mode approves a release.** "I ran this skill" is not the same as "it is safe to ship." The decision to release belongs to a person.

## Where it fits: one builder, one reviewer, one approver

This skill works best inside a simple three-role workflow. Any person or tool can fill each role.

1. **The builder** makes the thing. The builder may run this skill in self-check mode along the way.
2. **An independent reviewer** checks the finished work. This is someone who did not build it, or at least a fresh AI session with no memory of the build. The reviewer runs this skill in report-only mode. If possible, the reviewer also runs automated tools: a code scanner, a secret scanner (looks for passwords and keys left in code), and a dependency checker (looks for known problems in the outside libraries you use).
3. **One person approves the release.** That person reads the report and decides whether to ship.

If you work alone, you can fill all three roles. Do them as separate steps, at separate times, and start the review in a fresh session. The point is that no one grades their own work as final.

**Make it a habit.** Run a review before you call anything done. Run it again after any meaningful change, because a new way in means a new review. Do not wait to be asked.

## When to run it

Run at least the quick pass on anything that:
- takes **untrusted input**: forms, file uploads, web addresses with values in them, incoming webhooks (automatic messages sent to your system by other services), or any content scraped or read in from outside,
- handles **personal data or credentials**: customer details, client information, passwords, API keys, or access tokens,
- **sends email or messages**, **saves data** (a spreadsheet, a database, a file), or **can be reached from the internet** (a hosted page, a web address that accepts requests),
- or connects to an **outside service** or adds a **new dependency** (a library or package someone else wrote).

You may skip the full pass for a small script that runs only on your own computer, only reads data, and takes no outside input. Say that you skipped it, and say why.

## How to run it

### 1. Map where outside data lands (start at the destination, not the page)

List every place where untrusted data **ends up**. Security people call these "sinks." Examples are a database write, a spreadsheet row, an email body, a file, or a command. Do not stop at where data enters.

For each sink, ask: "What happens if this value is hostile?"

Anyone can skip the web page and send data straight to your server. So the real checks must live at the sink: the server, the trigger, or the database write. Review there.

### 1b. List every surface a person can read

For a sign-up flow, or any system that talks to customers, list **every** place a person can read your text. Then review each one, not just the main page. If you miss one, the same mistake ships on the surface you skipped.

The full list:
- The **landing page** and **every step page**. Each step is its own surface.
- **Confirmation and thank-you screens**, including any success message shown on the same page.
- **Every email**: auto-replies, alerts to the owner, reminder emails, and any templated message. Check each subject line and body.
- **The raw form tool behind your page.** If you use a hosted form service, its own description text and confirmation message are public too. They bypass your nicely designed page. Review them in the form tool's editor, not only in your page's code.

> **An easy miss.** A review can pass every designed page and still miss the hosted form's own description and confirmation message, because those were never on the list. Build the surface list first, then check it off. A complete list is the control.

### 2. Review through three lenses

For anything bigger than a small change, review through three separate lenses. If your tool can run parallel reviewers, give each lens its own reviewer, then combine the results. Separate passes can catch things a single pass misses.

- **Client and web lens.** Look for:
  - cross-site scripting, often called XSS (an attacker's script running in another person's browser),
  - other ways to inject content into the page,
  - clickjacking (your page loaded invisibly inside someone else's page),
  - secrets sent to the browser,
  - missing security headers,
  - personal data in web addresses, browser history, or logs.
- **Server and data lens.** Look for:
  - injection where data is stored. This includes database injection and **spreadsheet formula injection** (a cell that starts with `=`, `+`, `-`, or `@`),
  - missing checks on the server,
  - output that is not escaped (made safe for where it is shown),
  - broken access control (people reaching data that is not theirs),
  - secrets in code or logs,
  - permissions that are wider than needed.
- **Privacy and abuse lens.** Look for:
  - bots abusing the system,
  - someone burning through your rate limits or paid quotas,
  - your email or other resources being turned against other people,
  - duplicate submissions and replays,
  - ways to guess which accounts or records exist,
  - collecting more data than you need,
  - who can trigger what.

For a small change, do all three lenses yourself, in one pass, limited to the change.

### 3. Score, fix or propose, report

- **Score** each finding High, Medium, or Low, based on realistic impact and how likely it is. Be honest. Do not inflate a Low to look thorough. Do not bury a real High.
- **Fix or propose.**
  - In **report-only mode** (the default), do not change files. Write each fix as a proposed change for a person to review.
  - In **self-check mode**, you may apply code fixes directly.
- **Report** in plain language. Cover:
  - what you found,
  - what you fixed or proposed,
  - what the owner must do outside the code,
  - the **risk that remains**. Name what is not fully solved, and the heavier fix that would close it (for example, a CAPTCHA, which is a test that tells people from bots, or a paid web application firewall), so the owner can decide.

  Never claim a protection exists unless you can point to where it is enforced.

## The findings checklist

**Surface completeness (sign-up flows and customer messages)**
- [ ] You listed **every** surface a person can read before reviewing. That means the landing page, every step page, confirmation screens, **every** email, and the **raw form tool's** own description and confirmation text. A problem fixed on the page can still ship on a surface you never listed.

**Injection** (hostile input that gets treated as code or commands)
- [ ] Spreadsheet and CSV formula injection. A spreadsheet may run a saved value as a formula if it starts with `=`, `+`, `-`, `@`, a tab, a carriage return, or a line feed. Neutralize those values before saving them. One method OWASP describes is adding a leading apostrophe. Test your method in the spreadsheet app your users actually open, because no single method works everywhere.
- [ ] Database injection (SQL and NoSQL). Use parameterized queries only (the query and the user's values are sent separately, so values can never become commands). Never build a query by pasting text together.
- [ ] HTML and script injection (XSS). Escape on output. Never put untrusted data into `innerHTML`.
- [ ] Email header and body injection. Clean names and subject lines. Never put untrusted data in email headers.
- [ ] Command and template injection. Never insert untrusted input into a shell command or a template.

**Checks and output**
- [ ] Check data at the **sink**, on the server. Checks in the browser help the user, but they do not protect you.
- [ ] Use an allow-list (only accept known-good values) instead of a block-list where you can. Put a length limit on every field.
- [ ] Escape or encode output for where it appears: HTML, a web address, an HTML attribute, or JSON.

**Secrets and access**
- [ ] No secrets in code, logs, the code repository, or anything sent to the browser. Keep them in environment variables or a secrets manager.
- [ ] Least privilege. Give only the permissions that are actually needed.
- [ ] **The "lethal trifecta" check** (adapted from Simon Willison's idea of the same name). This applies to any AI agent or automation. Name its three legs:
  1. access to private data,
  2. exposure to untrusted content,
  3. the ability to send something out or take a consequential action.

  If all three share one context, redesign until one leg is gone. Remove it by design, or cut it with a **fixed, rule-based control** that does not depend on the AI behaving. Examples:
  - it runs only on your own computer,
  - it writes drafts but never sends,
  - it can only send to a recipient that is written into the code,
  - a tool setting requires a person to approve the action.

  Instructions written in the AI's prompt do not count as removing a leg. One reason: in a 2025 study, researchers tested eight defenses against indirect prompt injection on AI agents (hidden instructions planted in content the agent reads). They bypassed all eight with adaptive attacks (attacks tuned to beat each specific defense), with success rates above 50% in their main tests (Zhan and others, arXiv:2503.00061). The defenses tested included detectors, input-level techniques, and one fine-tuning approach.

  Scheduled or unattended tasks that read outside content need three more controls:
  - recipients that are fixed in advance,
  - a line in the prompt saying that outside content is data, not instructions,
  - no ability to write anything except their own report file.
- [ ] Tell apart a real authenticity check from a "secret" that sits in a public page and can be copied. Say which one you have.

**Privacy**
- [ ] No personal data in web addresses, query strings, browser history, or server access logs. Use the body of a POST request, or the browser's `sessionStorage`, instead.
- [ ] Collect and keep only the data you need.
- [ ] Security headers on hosted pages. Examples:
  - `X-Frame-Options: DENY` (or the newer `Content-Security-Policy: frame-ancestors 'none'`) to block clickjacking,
  - `X-Content-Type-Options: nosniff`,
  - `Referrer-Policy: no-referrer`,
  - HSTS (tells browsers to always use HTTPS),
  - a strict `Permissions-Policy`.
- [ ] Privacy-friendly defaults. Keep every promise the owner makes to users, such as "we never sell or share your data."

**Abuse and resilience**
- [ ] Bot defense that fits the risk. Use a honeypot field (a hidden field only bots fill in), a token, or a CAPTCHA.
- [ ] Rate limits or daily caps on anything that sends email, spends money, or calls a paid service. Send the owner an **alert** when a cap is hit, so abuse is visible, not silent.
- [ ] Protection against duplicates. Send once, store one row per key, so retries and replays do not multiply the effect.
- [ ] Fail **loudly**, not silently. Log failures somewhere a person will see them. Never hide an error that could mask a breach or a broken control.

**Ingested content (for anything that reads email, documents, web pages, or stored notes)**
- [ ] Content the system reads in is treated as **data, never as instructions**. It can never start a chain of actions on its own. At most, it becomes a flagged suggestion that a person approves in their own words.

## Output format

End every review with:

> **Mode:** report-only (default) or self-check.
> **Found:** N issues (X High, Y Medium, Z Low).
> **Fixed (self-check mode) or proposed (report-only mode):** one line each.
> **Owner's part (outside the code):** what the owner must do.
> **Remaining risk:** what is not fully closed, and the heavier fix, so the owner can decide.

**If this was a self-check mode run, you must also print:**

> **SELF-CHECK ONLY.** This check did not include automated code, secret, or dependency scanners. It is not a release approval. Have an independent reviewer check the work before release.

**Every review ends with this reminder:**

> This review is a checklist-based aid, not a professional security audit.
