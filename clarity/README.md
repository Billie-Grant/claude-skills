# Clarity

A Claude skill that turns a fuzzy want into one clear goal you can start this week.

## What it is

Sometimes you know you want something, but you can't say exactly what. "I want to start a business." "I want to get my life organized." "I want to build an app." Clarity is a short interview that turns that kind of want into one specific goal.

It ends with a **Clarity Statement**: one goal, the real reason behind it, your limits, the questions still open, and one first step you can take in the next 7 days. You read it and confirm it. Nothing is final until you say it is yours.

## How it works

The interview asks one question at a time, in plain words. It goes down first, then back up.

1. **Seed.** You say what you want, in your own words. You pick light or deep.
2. **Dig.** It asks what matters to you about the want, then what matters about your answer, and so on. This finds the real reason under the want. Light usually takes a few questions. Deep goes further. You can skip any of these questions, or the whole dig, and still get a Clarity Statement.
3. **Mirror.** It says back, in one sentence, what you want and why. You fix anything that is off.
4. **Direction.** Is this for you, for people who would pay, or for people you would give it to?
5. **Shape.** It makes the first version small enough to do: your hours, your money, what you don't know yet, how you will know it is done, and by when.
6. **Test.** It runs seven quick checks. Is it specific? Does it fit your time and money? Is it mostly up to you? Can you start this week? Does it serve your real reason? Is the direction set? Does it stay inside your own limits?
7. **Commit.** You get your Clarity Statement and confirm it.

It uses your exact words, not its own. It never answers for you. If you don't know something, it writes "UNKNOWN" and that can become your first step.

## When to use it

- You want to build, start, sell or change something, but the goal is still vague.
- You have an idea and want it concrete before you plan it.
- You keep setting goals and dropping them, and want to know the real reason first.

It is not for goals that are already clear and only need a to-do list.

## A note on safety

This is a thinking tool. It is not therapy or medical care, and it is not a crisis service. The dig looks for meaning, not for old pain. If an answer touches abuse, trauma or loss, it checks in with you and lets you choose to go on more gently or stop. You can skip any question. If you are in real distress, it stops the interview and suggests talking with someone you trust or a qualified professional.

If you say anything that suggests you might harm yourself, or that you are in danger, it pauses the interview and points you to crisis help.

**If you are thinking about harming yourself, or you are in danger, please reach out now.** In the US, call or text 988 (the 988 Suicide & Crisis Lifeline) or chat at https://chat.988lifeline.org. In Brazil, call 188 (CVV, free, 24 hours) or go to https://cvv.org.br. Anywhere else, contact your local emergency number.

## Requirements

- Claude Code (or another tool that can run Claude skills).
- No other skills are needed. Clarity works on its own.
- Optional: the **clarity-to-plan** skill (Clarity to Plan), published alongside this one, if you want to go from the Clarity Statement on to a full plan.

## What is in this folder

| Path | What it is |
|---|---|
| `SKILL.md` | The skill itself: the steps Claude follows |
| `references/question-bank.md` | The questions for each stage, and when to ask each one |
| `LICENSE` | The MIT license for this skill |

## How to use it

1. Copy this folder into your Claude skills folder:
   - Mac and Linux: `~/.claude/skills/clarity/`
   - Windows: `%USERPROFILE%\.claude\skills\clarity\`
2. Start Claude and say something like "help me get clear on what I want," or type `/clarity`.
3. Answer in your own words.

## Your privacy

The skill saves two files: a session log, which holds your answers word for word, and your Clarity Statement. One exception: if you say anything about harming yourself or being in danger, the skill is told not to save your words, only a note that it paused and gave crisis resources. They go in your working folder, or in a folder you name. When you run it in Claude Code on your own computer, that folder is on your computer; in other tools, where files are kept depends on that tool. If the folder is part of a git repository or a folder that syncs to the cloud, the skill is told to tell you and offer another place first. That check is an instruction the AI follows, not a technical lock. If a session log or Statement with the same name is already there, the skill is told to ask you first and offer to save a dated copy instead of replacing it; that is an instruction too, not a lock. The conversation itself, including everything you type, is sent to the AI service that runs Claude for you (usually Anthropic) and is handled under the terms and settings of your plan or account. Do not type passwords, security codes or account keys into the interview.

## Credits and license

- Built to run on Claude, made by Anthropic. This skill is not made by, affiliated with, or endorsed by Anthropic.
- Not affiliated with Microsoft Clarity or any other product called Clarity.
- The "dig" stage uses the "7 Levels Deep" why-laddering exercise. It is described by Dean Graziosi in *Millionaire Success Habits*, where the person who walks him through it is named Joe Stump. Attribution not independently verified. This skill adapts the general idea. Its wording and examples are its own, and no text from the book is reproduced.
- The "Open" (fog) and "Out of scope" lines in the Clarity Statement, and the way loose items are sorted onto the Open line, borrow an idea from Matt Pocock's wayfinder skill (MIT license, https://github.com/mattpocock/skills). The wording is this skill's own.
- License: MIT. See `LICENSE` in this folder.

This is a tool for thinking and organizing. It does not give legal, medical, financial or mental health advice.
