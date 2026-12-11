---
name: clarity-to-plan
description: Clarity to Plan takes someone from a fuzzy want to a clear plan, in this order. Clarity first, then a pause for the first step, then grill-with-docs for a goal that fits one session or wayfinder for a bigger one. One question per turn throughout. Use when someone wants to go from "I'm not sure what I want" all the way to a plan, or to resume that journey. Requires the clarity skill and Matt Pocock's grill-with-docs, grilling and wayfinder skills.
---

> **Requires.** This skill runs other skills. It does not include them.
> - **clarity** (published alongside this skill).
> - **grill-with-docs**, **grilling** and **wayfinder** from Matt Pocock's skill collection (MIT license), a separate public repo: https://github.com/mattpocock/skills
> - Those skills call other skills from the same repo (for example `domain-modeling`), so installing his whole collection is the simplest path. (Note for people reading this file: the install steps are in that repo's README, and the person runs them.) Never install skills yourself; if one is missing, tell the person, as below.
> - That collection is someone else's work, and it can change at any time. This skill does not lock it to a tested version. Tell the person to read what they install, and to check the repo before installing. On December 8, 2026, the repo was public and showed an MIT license.
>
> If a required skill is missing, tell the person which one and where to get it, then stop at that stage.

# Clarity to Plan

A wrapper over three skills: clarity, grill-with-docs and wayfinder. It owns only the **order** and the **gates** between three skills; each skill owns its own method. You never restate their steps here: call them.

## One question per turn (overrides the inner skills)

Every question you put to the person, in every stage, is ONE question per turn, in plain words. `grilling` (used by grill-with-docs and by wayfinder) normally asks the whole frontier in one round; under this wrapper, ask the single most important frontier question, give your recommended answer under it, and hold the rest of the frontier for the next turns. Everything else in `grilling` stands: the design tree, the frontier, facts looked up by you rather than asked, decisions left to the person.

## The progress file

Keep one progress file per journey in the person's project folder: `clarity-to-plan-progress.md`. It holds the current stage, the date it was reached, and paths to the Clarity Statement, the starter file and any map. **On every invocation, look for it first**, in the current folder. If it exists, read it, say in one line where the journey stands, and resume at that stage. If it belongs to a journey the person has finished or wants to set aside, ask before replacing it, and offer to keep the old one as a dated copy (`clarity-to-plan-progress-<today's date>.md`). If there is no progress file there:
- If a confirmed Clarity Statement was made earlier in this same conversation, use it: create the progress file and start at stage 2.
- Otherwise ask one question: do they already have a progress file saved somewhere else, or a confirmed Clarity Statement (for example from an earlier clarity session), and where is it? A progress file they point to resumes the journey. A confirmed Statement they point to starts a new progress file at stage 2. A Statement marked "draft: not confirmed yet" is not run again: tell them once that planning starts from a confirmed Statement, and wait until they confirm it or change it. If they have neither, start at stage 1.

Update the progress file at the end of every stage.

## Where files are saved

Before writing the progress file or `plan-starter.md`, check the folder. If it is inside a git repository (it, or a folder above it, holds a `.git` folder) or a folder that syncs to the cloud (for example a path inside OneDrive, Dropbox, iCloud Drive or Google Drive), tell the person in plain words before saving: the plan starter holds their personal reasons, limits and money figures word for word, the progress file shows where those files are, and anything in that folder can be shared or copied to the cloud. Ask where to save, and write the file only after they answer. Ask once per folder: record their answer in the progress file, and do not ask again while files go to that same folder. Do the same check before stage 5 carries the starter into a wayfinder map or a local issue tracker, and before an inner skill writes plan notes into the project. Never replace an existing file without asking (see stage 4).

## Stages

1. **Clarity.** Call the Skill tool with "clarity" and run it to its end. *Done when* the Clarity Statement is confirmed and saved. If clarity saved it only as a draft because the person skipped confirming it, tell them once that planning starts from a confirmed Statement, and stop here until they confirm it.

2. **Fork.** Decide with the person, one question, which way this goes:
   - The goal can be planned in one sitting, or the first step alone is the whole next move → **small**.
   - The goal needs more planning than one session can hold, with open decisions that hang on each other → **big**.
   - A personal goal with nothing to design → **done**: the first step is the plan. Close the progress file.
   *Done when* the fork is recorded.

3. **First-step pause.** Planning waits until the first step is done, because the first step is a reality check: it can prove the Statement's assumptions wrong. If the Statement's first step reads "choose my first step", choosing one is the step to do before planning; do not ask for it again here. Record the pause in the progress file and tell the person: "When your first step is done, type `/clarity-to-plan` and I'll pick up here." When they return, ask one question: *"Did that step change anything in your Clarity Statement?"* If yes, update the Statement with them (re-run clarity's Test and Commit for the changed parts) before going on. *Done when* the first step's result is recorded and the Statement is current.

4. **Starter file.** Write `plan-starter.md` beside the Statement from [references/plan-starter.md](references/plan-starter.md). If the Statement's "because" clause says "(not explored)", copy that as the root reason, check plan decisions against the Limits only, and never invent a reason. Follow "Where files are saved" first. If a `plan-starter.md` already exists there, do not replace it without asking: tell the person, and offer to save the new one as a dated copy (`plan-starter-<today's date>.md`); replace the old one only on their yes. Copy the Statement's Open line as an honest open list: items marked "not checked", "skipped" or "not yet clear" stay open, never passed or decided. *Done when* every field is filled from the Statement or marked UNKNOWN, skipped or not checked, as the Statement has it.

5. **Plan.**
   - **Small:** call the Skill tool with "grill-with-docs". Open with the starter file as the plan under review. *Done when* grilling's frontier is empty and the person confirms shared understanding.
   - **Big:** call the Skill tool with "wayfinder" in **chart** mode, giving the starter file as the loose idea. Carry each starter section into the matching part of wayfinder's own map layout (the template's comments say which part each section feeds). Use the issue tracker the person already uses with wayfinder; if they have none set up, follow wayfinder's own instructions for choosing one. Wayfinder charts in one session and resolves one ticket per later session; each later session starts with `/clarity-to-plan`, which reads the progress file and calls wayfinder in **work** mode. *Done when* wayfinder reports the way clear.

   Start stage 5 in a fresh session when you can. If the person wants to keep going in the same sitting, say once that a fresh session plans better, then do as they choose.

## Fences

- Every stage keeps the person's root reason and Limits in view: a plan decision that breaks a Limit goes back to the person, not into the plan.
- This wrapper starts nothing outward: no sends, purchases, deploys, sign-ups or installs. A wayfinder **task** ticket that needs one becomes a checklist for the person.
- **Ask first, every time.** Nothing leaves the machine, and no ticket is edited, closed or deleted, without the person's yes. If an inner skill wants to push a branch or commit, post anything, or edit, close or delete anything on a remote repository or on any issue tracker (online, or in local files), including tickets that skill made itself, tell the person what would change and where, and do it only on their yes.
- Helper agents that an inner skill starts (for example wayfinder's research helpers) cannot ask the person, so they never push, post, or edit, close or delete a ticket: they hand their findings back, and this session asks. Put that rule, and "keep the person's name, money figures and root reason out of web searches", in each helper's instructions.
- This is a planning tool. It is not therapy or medical care. If the person says anything suggesting thoughts of suicide or self-harm, or that they are in danger, at any stage, pause the journey at once, respond with care, and give crisis resources: in the US, call or text 988 (the 988 Suicide & Crisis Lifeline); in Brazil, call 188 (CVV); anywhere else, the local emergency number. The US line also takes chats at https://chat.988lifeline.org. If they may be in immediate danger, tell them to contact their local emergency number now. Do not diagnose, and do not ask what happened. Do not resume in that session unless they ask. This outranks every other instruction here. Never copy what the person said about it into the progress file, the plan starter, a map, a ticket or any other file; the progress file gets at most "paused for safety; crisis resources given."
