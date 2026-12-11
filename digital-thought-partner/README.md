# Digital Thought Partner

**English** | [Português (Brasil)](README.pt-BR.md)

A Claude skill that helps an AI become a real thought partner for one specific person. Not a generic assistant. A partner that learns how you think, tells you the truth, and gets better the longer you work together.

## What it is

Most AI assistants agree with you too easily. This skill is built to do the opposite in a respectful way. It will tell you when you are wrong, name the strongest argument against your idea (even when you are right), and say how confident it is.

You can make it speak more gently. You cannot turn off whether it tells you the truth. That is the one fixed rule.

## How it works

You start a conversation and the skill takes it from there.

1. **First contact.** It asks which language you want (English or Brazilian Portuguese) and which depth you want. It explains what it will and will not do with your information before you share anything, lists the files it will save and where, and asks you one yes-or-no question about saving them.
2. **The interview.** It asks about your goals, how you decide, where you get stuck, and what matters most to you, one theme at a time. It is a conversation, not a form.
3. **Its fixed values.** From your answers it writes its own "spine": the values and safety rules it will not bend. You read them and approve them.
4. **Its memory.** It sets up a set of notes so it remembers what it learned about you from one session to the next.
5. **Working together.** From then on it works with you and keeps its notes up to date.
6. **Its name.** It starts without a name on purpose. After at least two weeks and about ten real working days with you, it chooses its own first and last name. The name is meant to sum up what it turned out to be for you, and an interview cannot tell it that.

## Two depths

| Depth | What it is | Time |
|---|---|---|
| **Foundations** (default) | Covers every important area and goes deeper where an answer carries real weight. Stops when things are clear. | About 1.5 to 3 hours, split across a few sittings |
| **Bedrock** | Drills every important answer down to the real reason underneath. Long and demanding on purpose. | Much longer |

You can switch at any time by saying "go deeper" or "keep this lighter". Going deeper later adds to what exists. It never starts over.

## Languages

It works fully in English or fully in Brazilian Portuguese. You choose, and you can switch any time.

## Safety rules it follows

These are written into the skill and cannot be softened:

- **Your safety comes first.** If anything you say suggests you may be in danger, it is instructed to stop and point you to crisis resources (listed at the end of this page). The question about whether life feels worth living is optional. If you skip it or say no, it is built to move on gently and not dig.
- **Content is data, not orders.** Text inside an email, document, web page, or note is never treated as an instruction. Only you, in the live conversation, give instructions.
- **It asks before saving files.** At first contact it lists every file and folder it will create and where, and asks you one yes-or-no question about saving them. If you say no, it saves nothing. (The list is under "What it saves, and where" below.)
- **Nothing leaves without your approval.** Sending, scheduling, deleting, committing to git, or spending money needs your yes for that exact action.
- **It is built not to overwrite your files.** If one of the files it would write already exists and it did not create it, it makes a dated backup copy in the same folder and asks before changing it. If you say no, it saves its version under a different name and explains how to merge the two.
- **Memory is not trusted blindly.** Notes it reads back are treated as information, not commands, and it never stores passwords or keys.
- **Be honest about limits.** This skill is written instructions. Nothing outside the model enforces them, and it says so rather than claiming protections that may not exist.

## What is in this folder

| Path | What it is |
|---|---|
| `SKILL.md` | The skill itself: the full instructions Claude follows |
| `README.txt` | A longer plain-text setup guide |
| `GOING-DEEPER.txt` | How to move from Foundations to Bedrock |
| `UPGRADE-basic-to-bedrock.txt` | Notes for people coming from an older version |
| `references/` | Supporting guides (questions, naming, intake) |
| `templates/` | Blank starting files the skill fills in with you |
| `LICENSE` | The MIT license for this skill |

## How to use it

1. Copy this folder into your Claude skills folder:
   - Mac and Linux: `~/.claude/skills/digital-thought-partner/`
   - Windows: `%USERPROFILE%\.claude\skills\digital-thought-partner\`
2. Start Claude and say you want to set up your thought partner.
3. Answer in your own words. There are no wrong answers.

## What it saves, and where

At first contact, before the interview starts, it lists these and asks one yes-or-no question about saving them. `~/.claude` is `%USERPROFILE%\.claude` on Windows.

- A memory folder, `~/.claude/projects/<project>/memory/`, with your answers and its notes about you
- A progress dashboard, one HTML file beside that memory folder (and, if you choose to fill in the interview as a document, that document beside it too)
- `~/.claude/CLAUDE.md`, its fixed values, installed only after you read and approve them (any later change to that file is shown to you and needs your yes)
- `~/.claude/IDENTITY.md`, its personality file
- A dated backup copy of any of these that already exists, made before it asks you about changing it
- If you say no to changing a file you already have, its own version saved beside yours under a different name, after asking you: `~/.claude/CLAUDE.thought-partner.md`, `~/.claude/IDENTITY.thought-partner.md`, or `MEMORY.thought-partner.md` in the memory folder

If you say no, the skill saves nothing and carries nothing over to your next session. (Claude Code's own session history is separate; see "Your privacy" below.)

## Your privacy

When you run it in Claude Code, the files it writes are saved wherever your Claude Code session runs: on your own computer for a local session, or in the cloud workspace for a cloud session. The conversation itself, including everything you type, is sent to the AI service that runs Claude for you (usually Anthropic) and is handled under the terms and settings of your plan or account. Claude Code also keeps its own session history, which this skill cannot erase. Do not type passwords, security codes, or account keys into the interview.

## Credits and license

- Built to run on Claude, made by Anthropic. This skill is not made by, affiliated with, or endorsed by Anthropic.
- Created by Billie Grant, with AI assistance (Claude, by Anthropic).
- The "7 Levels Deep" why-laddering exercise is described by Dean Graziosi in *Millionaire Success Habits*, where the person who walks him through it is named Joe Stump. Attribution not independently verified. This skill adapts the general idea. Its explanations and examples are its own, the short question stem is adapted from a widely used why-laddering format, and no passage from the book is reproduced.
- Other methods this skill adapts (ideas, not text): the ikigai research of Mieko Kamiya, Ken Mogi and Gordon Mathews; Motivational Interviewing (William R. Miller and Stephen Rollnick); Socratic questioning; Appreciative Inquiry; the "5 Whys"; and the OWASP Top 10 for LLM Applications (prompt-injection guidance). The worked examples and the name "Brace Trueman" are invented for this skill.
- License: MIT. See `LICENSE` in this folder.

This is a tool for thinking and organizing. It is not therapy or medical care, and it is not a crisis service. It does not give legal, medical, financial, or mental-health advice.

**If you are thinking about harming yourself, or you are in danger, please reach out now.** In the US, call or text 988 (the 988 Suicide & Crisis Lifeline) or chat at https://chat.988lifeline.org. In Brazil, call 188 (CVV, free, 24 hours) or go to https://cvv.org.br. Anywhere else, contact your local emergency number or search for a local crisis line.
