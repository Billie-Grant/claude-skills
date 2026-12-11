# Clarity to Plan

A Claude skill that walks you from "I'm not sure what I want" to a real plan, one question at a time.

## What it is

Clarity to Plan is a guide that runs other skills in the right order. It does not do the planning itself. It makes sure each step happens at the right time.

1. First you get clear on one goal, with the **clarity** skill.
2. Then you pause and do your first step for real.
3. Then you plan, with a planning skill sized to your goal.

It keeps a small progress file, so you can stop and come back in a later session. Type `/clarity-to-plan` and it picks up where you left off.

## How it works

1. **Clarity.** It runs the clarity interview. You end with a Clarity Statement you have confirmed.
2. **Fork.** It asks one question to sort your goal:
   - **Small:** you can plan it in one sitting.
   - **Big:** it needs more planning than one session can hold.
   - **Done:** it is a personal goal, and your first step is the plan.
3. **First-step pause.** Planning waits until you do your first step. That step is a reality check. It can show that part of your goal was wrong. When you come back, it asks if anything changed, and updates your Statement with you.
4. **Starter file.** It writes a short plan starter from your Statement.
5. **Plan.**
   - Small goal: it runs **grill-with-docs**, which questions the plan with you until you both agree on it.
   - Big goal: it runs **wayfinder**, which turns the goal into a map of open decisions and works through them one per session.

The whole way, it asks one question per turn, keeps your real reason and your limits in view, and sends, buys, installs or signs up for nothing on its own. It is told to ask you before anything is pushed or posted online, and before any ticket is changed, closed or deleted (an instruction the AI follows, not a technical lock).

## When to use it

- You want to go all the way from a vague idea to a plan.
- You already have a Clarity Statement and want to plan from it.
- You started this journey before and want to pick it back up.

If you only want a clear goal, use the clarity skill by itself.

## Requirements

This skill needs four other skills. It does not include them. Install them first.

- **clarity**, published alongside this skill.
- **grill-with-docs**, **grilling** and **wayfinder** from Matt Pocock's skill collection, a separate public repo: https://github.com/mattpocock/skills (MIT license).
  - These skills call other skills from the same repo, for example `domain-modeling`. Installing his whole collection is the simplest way to get everything they need.
  - Follow the install steps in that repo's README.
  - wayfinder keeps its map on an issue tracker. Its own instructions explain how to choose one.

**Read before you install.** Matt Pocock's collection is someone else's work, and it can change at any time. This skill does not lock it to a tested version. Skills are instructions that Claude follows on your computer, so read what you install, and check the repo before installing. On December 8, 2026, the repo was public and showed an MIT license.

Without these skills, Clarity to Plan can run only the clarity stage.

## What is in this folder

| Path | What it is |
|---|---|
| `SKILL.md` | The skill itself: the order and the checkpoints Claude follows |
| `references/plan-starter.md` | The template for the plan starter file |
| `LICENSE` | The MIT license for this skill |

## How to use it

1. Install the required skills above.
2. Copy this folder into your Claude skills folder:
   - Mac and Linux: `~/.claude/skills/clarity-to-plan/`
   - Windows: `%USERPROFILE%\.claude\skills\clarity-to-plan\`
3. Start Claude and type `/clarity-to-plan`.

## Your privacy

When you run it in Claude Code, the files it writes (a progress file, your Clarity Statement and your plan starter) are saved in your project folder: on your own computer for a local session, or in the cloud workspace for a cloud session. Your plan starter holds your reasons, limits and money figures word for word. If the folder is part of a git repository or a folder that syncs to the cloud, the skill is told to tell you and ask where to save first, and it is told never to replace an earlier plan starter without asking. It is also told never to copy anything you say about harming yourself or being in danger into these files. These are instructions the AI follows, not a technical lock. If you use wayfinder with an online issue tracker, your plan goes there too, so pick a private one if your plan is private. The conversation itself, including everything you type, is sent to the AI service that runs Claude for you (usually Anthropic) and is handled under the terms and settings of your plan or account. Do not type passwords, security codes or account keys.

## Credits and license

- Built to run on Claude, made by Anthropic. This skill is not made by, affiliated with, or endorsed by Anthropic.
- Not affiliated with Microsoft Clarity or any other product called Clarity.
- The planning stages use Matt Pocock's **grill-with-docs**, **grilling** and **wayfinder** skills (MIT license, https://github.com/mattpocock/skills). They are not copied or bundled here. You install them from his repo.
- The plan starter template is based on the idea of the map in Matt Pocock's wayfinder skill. The section names and wording are this skill's own.
- Through the clarity skill, the first stage uses the "7 Levels Deep" why-laddering exercise. It is described by Dean Graziosi in *Millionaire Success Habits*, where the person who walks him through it is named Joe Stump. Attribution not independently verified. The clarity skill adapts the general idea. Its wording and examples are its own, and no text from the book is reproduced.
- License: MIT. See `LICENSE` in this folder.

This is a tool for thinking and planning. It is not therapy or medical care, and it is not a crisis service. It does not give legal, medical, financial or mental health advice.

**If you are thinking about harming yourself, or you are in danger, please reach out now.** In the US, call or text 988 (the 988 Suicide & Crisis Lifeline) or chat at https://chat.988lifeline.org. In Brazil, call 188 (CVV, free, 24 hours) or go to https://cvv.org.br. Anywhere else, contact your local emergency number.
