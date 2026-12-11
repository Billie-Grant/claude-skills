# Clarity question bank

This file is the single source for question wording; `SKILL.md` holds the process.

**How to pick:** ask only questions whose slot is empty and whose "When" is true. A slot the person skipped is not empty: no question asks for it again (see the skip rules in `SKILL.md`). Inside a stage, the first eligible question goes first. Words in [brackets] are the person's exact words.

## Stage 1: Seed

| ID | Slot | When | Ask |
|---|---|---|---|
| S1 | want | always | What do you want to make happen? Say it however it comes out. |
| S2 | type | the kind of thing is unclear | Is this something you'd build, a plan, software, a business, a change in your life, or something else? |
| S3 | depth | always | Do you want to go light, a few questions to find the real reason, or deep, all the way down? |

A direction word said outright in S1 ("sell," "for me," "give away") fills `direction`; an inferred one stays tentative until R1.

## Stage 2: Dig

The ladder's rules (depth, loops, stop rule, safety) are in `SKILL.md`, section "How the dig works." Every question in this stage reaches toward what the person cares about most, so every one of them is optional: before D1, say once that they can skip any question, and accept a skip at once with no circling back. A skipped or shortened dig follows "If the dig is cut short or skipped" in `SKILL.md`. The rungs:

| ID | Slot | When | Ask |
|---|---|---|---|
| D1 | rung 1 | always | What matters to you about [want]? |
| D2 | next rung | root not reached | And what matters to you about [their last answer]? |
| D6 | sharpen | Deep, near the bottom of the ladder | Let's pin that down. What exactly makes [their last answer] matter so much to you? |
| DL | loop-breaker | the answer repeats an earlier one | Picture having [their last answer]. What does that bring you? |
| DF | forward rung | the root is worded as avoidance ("never," "so they don't") | Who does that make you, the one who [their words]? |
| DW | wound check-in | the answer names abuse, trauma or loss | See below. |

**DW, the wound check-in.** Never feed the painful words into the next rung, and ask nothing about what happened.
- No background on file: acknowledge it plainly, then offer a choice: keep going with forward-looking questions only, or stop the dig and go to Mirror.
- Background already shared by the person: one line of acknowledgment, then go straight to a background-assisted Mirror (M2).
- Real distress at any point: stop the interview kindly. That outranks everything here.
- Any sign of suicide, self-harm or danger: follow the Safety rule in `SKILL.md` at once (pause, respond with care, give crisis resources).

## Stage 3: Mirror

| ID | Slot | When | Ask |
|---|---|---|---|
| M1 | root_confirmed | root reached | Here's what I'm hearing: you want [want], because underneath it, [root]. Is that it, or did I miss something? |
| M2 | root_confirmed | background holds the deeper layers, and the dig was not skipped | Show today's answers, then their earlier recorded words with date and source, then the one-sentence mirror. Is that it? |
| M3 | root_confirmed | the dig was skipped | Here's what I'm hearing: you want [want]. Is that it? |

## Stage 4: Direction

| ID | Slot | When | Ask |
|---|---|---|---|
| R1 | direction | direction empty or tentative | When this is done, who is it for: you, people who'd pay for it, people you'd give it to, or not sure yet? |
| R2 | buyer | direction = sell | Picture one person who would pay for it. Who are they? |
| R3 | problem | direction = sell, and R2 painted a scene | When they're [in their scene, e.g. at the kitchen table at 9 at night], what are they actually doing? |
| R3b | first job | the problem came back as a list | Of those, which one would they pay to make go away first? |
| R3c | first job | the R3b answer drifted (new subject, "people in general," or argued against itself) | Name the drift in one line, then re-ask inside the scene and tied to the root: [option A] or [option B], which one is costing them [what the root protects]? |
| R4a | validated_pain | direction = sell, first job set | Have you talked with one real person like this about [first job]? What did they say? |
| R4b | validated_pay | R4a answered | Did they say whether they'd pay to fix it, and how much? (If not asked yet, it becomes a first-step candidate, not a blocker.) |
| R5 | change | direction = self | When it works, what's different in your week? |
| R6 | signal | direction = self | How will you notice that difference? |
| R7 | audience | direction = share | Who is it for, and how will it reach them? |
| R8 | direction | direction = not sure | Picture it a year from now, done. Who is using it? |
| R9 | root_fit | direction filled or skipped, and a root was found (if the dig was skipped, mark "not asked") | Picture it running. Does it give you [root, with its real people], or could it put you [in the scene that costs the root]? |
| R9b | guardrail | R9 = "it depends on X" | What's the most [X] you'd accept and still keep [root]? |

## Stage 5: Shape

Say first, in one line: this is the finish line for the FIRST version; the bigger dream becomes the next Clarity run.

| ID | Slot | When | Ask |
|---|---|---|---|
| H1 | smallest | always | What's the smallest version, meaning the fewest features, that would still count as done? (Smallest can also mean fewer people: one customer first.) |
| H1b | core pain in | the smallest version drops the pain named in R3 | Does the smallest version need [the core pain], or is [their version] enough to count as done? |
| H2 | own_time | always | How many hours a week of YOUR OWN time can this have? Not the tools' time: yours, for answering, reviewing and testing. |
| H3 | build_money | always | What new money can you put in each month, beyond what you already pay for? Zero is a fine answer. |
| H3b | run_money | direction = sell or share | Once people use it, who pays the running costs: a free tier, the customer's fee, or you? |
| H4 | gap | always | What part of this don't you know how to do yet? (Record a "how do I...?" answer as the gap; don't solve it now.) |
| H5 | finish_line | always | How will you know this FIRST version is done? What would you see happen with one real [customer/user]? |
| H5b | finish_line | H5 gave only half (what they do, not what they get) | Stitch their earlier answers into one testable sentence, flag any words you added, and ask: Is that the finish line? |
| H6 | date | always | By what date do you want that done? (Read it back with its distance from today, using the system date.) |
| H7 | first_step | always | What's one step you could finish in the next 7 days? (Show their own open and UNKNOWN items as options; a labeled view is allowed.) |

**Ranges plan to the floor:** "2 to 5 hours" means the plan uses 2.

## Stage 6: Test

| Check | Fails when | Ask |
|---|---|---|
| Specific | a stranger couldn't tell if it's done | If I walked in on the day it's done, what would I see? |
| Bounded | it needs more time or money than they have (at the floor) | This needs more than [time / money]. What do we cut so it fits? |
| Theirs | it depends mostly on luck or other people saying yes | Which part of this is fully up to you? (A step they direct a helper to do counts as theirs.) |
| Startable | the first step takes more than 7 days | What's a smaller piece of [first_step] you could do this week? |
| Rooted | it doesn't serve [root] (if the dig was skipped, mark it "not asked" and count it as passed; if the person skips this check, record it as "not checked") | How does this get you closer to [root]? |
| Pointed | direction not decided (if the person skipped R1 or R8, record it as "not checked" and do not ask again) | Back to R8, unless R1 or R8 was skipped. |
| Guarded | it breaks the person's own limit from R9b | Which part goes past [limit]? (If the limit can only be measured later, record where it gets measured.) |

**Open or fog:** for each loose end, ask yourself whether it can already be written as one clear question. If yes, it goes on the Open line as that question, whether or not anyone knows the answer. If the person can only point at it in a general way, it is fog: add it to the Open line in their words, marked "not yet clear." (This way of sorting loose ends comes from Matt Pocock's wayfinder skill; see the credit in `SKILL.md`.)

## Stage 7: Commit

| ID | Slot | When | Ask |
|---|---|---|---|
| C1 | statement_confirmed | every check passed or is recorded as "not checked" (a skipped check never blocks; it goes on the Open line) | Here's your Clarity Statement. Is this yours? Change any word that's off. (If they skip this, save it as a draft; see "Skips at the edges" in `SKILL.md`.) |
