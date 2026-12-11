# Workflow template (optional, for Claude Code with the Workflow tool)

**This file is optional.** It only applies if you use Claude Code and your setup includes the Workflow tool, which can run many research helpers at the same time. If you do not have that tool, skip this file. The skill works the same way without it. Do the steps one at a time with web search or a few helpers: research each option, try to knock each one down, look at the experts, then pull it all together.

The script below is a starting skeleton. It sends each option through research and a skeptic check in parallel, looks at the experts at the same time, and asks a final helper for a draft ranking. Adapt the operator profile, the list of options, and the list of experts to your case.

**Important:**
- The operator profile is the most important input. In this skeleton it goes to the final helper, so the scores fit the real person, not an average beginner. If you want the research helpers to judge fit too, add `${OPERATOR}` to their prompts. If you do, also tell them never to put the profile's personal details (name, contacts, address, employer, money figures, health details) into a search query. Build the profile from your saved notes or from the intake questions before you run anything.
- The final helper's ranking is only a cross-check. **You** (the main assistant) do the final ranking and write-up, using judgment and the rules in `SKILL.md`.
- The schema lines below are placeholders. Before running, replace each one with a real JSON Schema of the form `{ type: 'object', properties: { ... }, required: [ ... ] }`. The comments list the fields to include.
- The function names used here were checked against the Workflow tool reference in December 2026. The script itself has not been test-run. Check the current Claude Code documentation if anything fails.

```javascript
export const meta = {
  name: 'ai-venture-scout-research',
  description: 'Research and rank candidate AI ventures for one operator',
  phases: [
    { title: 'Models', detail: 'Research each candidate option, then try to disprove each one' },
    { title: 'Experts', detail: 'Look at named experts and people actually doing the work' },
    { title: 'Synthesis', detail: 'Score, rank 1 to N, and surface the best unnamed option' },
  ],
}

// Build this from your notes about the operator. Be specific and honest,
// INCLUDING known failure patterns, current commitments, and the real timeline.
const OPERATOR = `OPERATOR PROFILE (rank everything against THIS person, not an average beginner):
- <strengths, hard skills, industry knowledge, tools they already own>
- <warm contacts, audiences, licenses, languages, communities>
- <money available, hours per week, comfort with risk>
- <known failure patterns, for example: builds too much and ships too little, avoids sales calls, takes on too much and drops things>
- <the real timeline, and whether this REPLACES or ADDS TO current work>
- <values or limits that rule some options out>`

// Replace each placeholder with a real JSON Schema (see the note above).
const MODEL_RESEARCH_SCHEMA = { /* name, one_liner, how_you_get_paid, time_to_first_dollar,
  can_hit_target_window, startup_cost, skills_required, demand, saturation,
  realistic_30day_revenue, realistic_90day_revenue, typical_pricing, scalability,
  top_risks, who_teaches_it, real_examples, evidence_quality, fit_for_operator, sources */ }
const VERIFY_SCHEMA = { /* model_name, hype_level, claims_that_dont_hold_up,
  realistic_revenue_reassessment, saturation_reality, base_rate_success, hidden_costs_or_skills,
  verdict, confidence */ }
const EXPERT_SCHEMA = { /* expert_or_cluster, who_they_are, ai_money_thesis, specific_tactics,
  what_they_sell, credibility, most_replicable_free_tactic, relevance_to_operator, sources */ }
const SYNTHESIS_SCHEMA = { /* comparison_matrix[], preliminary_ranking[], focus_tension,
  best_unnamed_option, strongest_counterargument_to_number_one, bottom_line */ }

phase('Models')
// Each item needs a name and a short key, for example { key: 'chatbot', name: 'AI chatbot service' }.
const MODELS = [ /* the standard list + the operator's own focused versions */ ]

// Pipeline: research, then skeptic check, for each option, with no waiting between stages.
const modelResults = await pipeline(
  MODELS,
  (m) => agent(
    `Careful, skeptical analyst. Research how people ACTUALLY make money today with this model, as a ` +
    `solo operator on a small budget. MODEL: ${m.name}. Use web search and web fetch. Prefer primary ` +
    `sources and be skeptical of guru claims. Be honest about the operator's deadline. Keep first ` +
    `dollar separate from steady income. Label every number as typical, best case, or anecdote, with a source and date.`,
    { label: `research:${m.key}`, phase: 'Models', schema: MODEL_RESEARCH_SCHEMA, agentType: 'general-purpose' }
  ),
  (research, m) => agent(
    `Skeptic. Your job is to disprove inflated claims in this research. MODEL: ${m.name}. ` +
    `RESEARCH: ${JSON.stringify(research)}. Spot-check with web search. Challenge the 30-day and ` +
    `90-day timeline, how crowded it really is, how often it works, hidden costs, and survivorship ` +
    `bias. Return an honest verdict. Never present an estimate as a measured fact.`,
    { label: `verify:${m.key}`, phase: 'Models', schema: VERIFY_SCHEMA, agentType: 'general-purpose' }
  )
)

phase('Experts')
// Each item needs a key and a prompt naming who or what to look at.
const EXPERTS = [ /* experts the operator mentioned + groups of people doing the work */ ]
const expertResults = await parallel(EXPERTS.map((e) => () => agent(
  e.prompt + ` Use web search and web fetch. Separate what is documented from what is marketing. Cite sources.`,
  { label: `expert:${e.key}`, phase: 'Experts', schema: EXPERT_SCHEMA, agentType: 'general-purpose' }
)))

phase('Synthesis')
const synthesis = await agent(
  `Blunt strategy reviewer. Do not flatter. ${OPERATOR}\n\nRESEARCH AND SKEPTIC CHECKS: ` +
  `${JSON.stringify(modelResults.filter(Boolean))}\n\nEXPERTS: ${JSON.stringify(expertResults.filter(Boolean))}\n\n` +
  `Produce: (1) comparison_matrix scoring each model 1-5 on speed_to_cash, low_startup_cost, ` +
  `open_market, fit_to_operator, room_to_grow, builds_on_existing_work, with a total and notes; ` +
  `(2) preliminary_ranking 1 to N (1 = start now, N = good but wait, because...); (3) focus_tension ` +
  `(replace or add; does #1 build on current work or split attention?); (4) best_unnamed_option; ` +
  `(5) strongest_counterargument_to_number_one; (6) bottom_line. Base it on sourced numbers, not promotion.`,
  { label: 'synthesis', phase: 'Synthesis', schema: SYNTHESIS_SCHEMA, agentType: 'general-purpose', effort: 'high' }
)

return { models: modelResults.filter(Boolean), experts: expertResults.filter(Boolean), synthesis }
```

Notes:
- Use `schema:` on every helper so results come back in a fixed shape, with no parsing.
- Use `agentType: 'general-purpose'` for research and expert helpers so they have web tools.
- If the operator corrects the framing later (for example, "this replaces my current side job" or "the deadline is 90 days, not 30"), edit the `OPERATOR` text and the synthesis prompt, then run again with `resumeFromRunId`. Unchanged research steps are reused, so only the synthesis runs again.
- Match the size to the request. A quick gut check needs fewer options and one skeptic per option. "Be thorough" or "rank the top 10" justifies the full list plus the operator's own versions.
