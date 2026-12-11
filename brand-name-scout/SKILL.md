---
name: brand-name-scout
description: Generate brand, business, product or domain names, run a quick PRELIMINARY screen on them, and hand off a clean packet for a trademark attorney. Use when the user needs to name a company, product, project or brand; wants names that are "free and clear" or "safe to use"; asks whether a name is taken, available, trademarked or registered; wants a domain or social handle checked; or wants sci-fi, fantasy or other genre-flavored names screened so they do not borrow a word someone invented for a story. Produces a ranked shortlist plus one filled attorney packet per finalist. This is a preliminary screen and idea generator only. It is not legal clearance and not legal advice. Only a licensed trademark attorney can clear a name.
---

# Brand Name Scout

Generate many name ideas. Throw out the obvious losers early. Package the best few so a licensed trademark attorney can finish the job quickly.

---

## 1. Read this first: what this skill is and is not

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.**
> A name is not safe to use, adopt or register until a licensed trademark attorney clears it. Using this skill does not create an attorney-client relationship with anyone.

Say this plainly to the user at the start of every run, and stamp it on every file you produce.

If the user says they have received a cease-and-desist letter, are in a dispute, or face a filing deadline, tell them to contact a trademark attorney now, and do not use this skill for that.

**What it does.** It helps the user find names that look worth an attorney's time, and it removes names that are plainly taken or risky. That is all.

**Why a search can never equal clearance.** In the United States, trademark rights can come from using a name in business, not only from registering it. A business that used a name first can have rights with no government record at all. No database search can see that business. A trademark attorney also weighs many legal factors that a tool cannot judge. That judgment is the attorney's job.

**Scope.** This skill is built around United States federal trademark records. It does not cover other countries. If the user will sell outside the United States, tell them the attorney must look at those countries too.

**Laws and websites change.** Everything here was written in 2026. Tell the user to check that the tools and rules still work the way this skill says.

Two words, used carefully all the way through:

- **Knockout:** a fast, cheap first check of the federal trademark register for names that are the same or very close, in the same kind of business. It gives a rough go or no-go. It skips unregistered use, state registrations, foreign filings and sound-alike names.
- **Clearance:** a licensed attorney's full search and legal opinion. **This skill never produces clearance.** It prepares the packet the attorney uses.

---

## 2. The six steps

This is a common professional naming sequence, adapted into six steps. (Credit and limits on the source are in `README.md`.) The user always makes the final choice. The skill never picks the winner.

| Step | What happens |
|------|--------------|
| **1. Brief** | Agree with the user on what the name must say, who will hear it, what the business sells, and what is off limits. |
| **2. Generate** | Make lots of candidates. Quantity first. Use the techniques and word bank in the playbook. |
| **3. First cut** | Cut hundreds down to about 15 to 25 using the rubric: easy to say and spell, length, meaning, and a first language check. |
| **4. Screen** | Run the fiction fence, the federal trademark knockout, a web search for unregistered use, the state and social handle look-ups, and the domain check. |
| **5. Score and rank** | Score the survivors with the rubric and narrow to 5 or 6 finalists. |
| **6. Attorney packet** | Fill one attorney packet per finalist. |
| *(User decides)* | The user picks a direction and takes it to a licensed trademark attorney. |

**Optional split of work.** If you can use helper agents, one can generate and score names, one can run the legal-style screens, and one can run the domain checks. Use your strongest available model for the trademark and fiction-fence steps and for the attorney packet. Do not cut corners on those.

---

## 3. How to run each step

At every step, say plainly what was automated and what was done by hand. If a check is manual, write **MANUAL**. If a check was skipped, write **NOT RUN**.

### Step 1: Brief
A conversation with the user. No tools needed. Use the brief template in `references/name-generation-playbook.md`. The most important line is what the business actually sells. That decides which trademark classes to search later.

### Step 2: Generate
Follow `references/name-generation-playbook.md`. Make candidates with all six techniques. For genre flavor, start from the word bank in that file. Invented words are the strongest to own, but they take more work to make meaningful.

If the field is crowded (for example AI or software), consider the "domain-first" mode in the playbook. It runs the free domain check on the whole list before the deeper screens. Any time you run the domain check, follow the privacy and name-cleaning rules in step 4(e) first.

### Step 3: First cut
Apply `references/scoring-rubric.md` to cut the list to about 15 to 25 names.

Screen each language the audience speaks as its **own separate group**. For example, Spanish and Brazilian Portuguese are different languages with different problem words. Machine translation and AI can only flag a word for a closer look. They can make mistakes and must not make the decision. **A native speaker of each language must review the finalists.**

### Step 4: Screen
Full details are in `references/knockout-methodology.md`, `references/fiction-name-fence.md` and `references/data-sources.md`.

**(a) Fiction fence first.** Run `references/fiction-name-fence.md` on every genre-flavored name. A word invented for a story or franchise is dropped. Do not spend more effort on it.

**(b) Federal trademark knockout (MANUAL).**
- Decide the likely trademark class or classes. There are 45 classes: 34 for goods and 11 for services.
- The USPTO (United States Patent and Trademark Office) search site is `tmsearch.uspto.gov`. It replaced the older TESS system on November 30, 2023. There is no public search API behind it, so the search is done by hand in a browser, or with browser help. Never tell the user the skill "automatically searched the USPTO."
- If the search finds a specific application or registration number, the USPTO's TSDR service can look up that one record's status. It is a look-up by number, not a search.

**(c) Unregistered use.** Run ordinary web searches for businesses, products, apps and social accounts already using the name. This catches some earlier users and misses others. Report what you find as leads, never as clearance. These searches send the name to a search engine, so the privacy rule in step (e) applies here too.

**(d) State and social handle look-ups (MANUAL).** There is no reliable free tool for these. Give the user links to check by hand. See `references/data-sources.md`.

**(e) Domains (automated, free, no key).**

**Privacy: tell the user before you run it that candidate names leave the computer.** The script sends each candidate name, along with the user's internet (IP) address, to the registry that runs each domain ending being checked. (Its first request, to IANA, carries no candidate names.) Registries and search engines can keep records of what was looked up. Typing a name into the USPTO search, a state business site or a social platform also sends it to that site. Ask the user whether any name is unreleased or confidential. Keep those names out of the look-ups and the web searches, and mark their status **NOT RUN**, until the user says it is OK.

**Clean every name before it goes into the command.** Write each name in its domain form yourself: lowercase, with spaces removed (for example "Lumen Labs" becomes `lumenlabs`), and tell the user which form you checked. Then check it: only the letters a to z, the digits 0 to 9 and the hyphen, 1 to 63 characters, not starting or ending with a hyphen. If a name has any other character, leave it out of the command and tell the user why. Do not delete characters to make a name pass, because that looks up a different name. Pass each cleaned name as its own argument; a name made only of letters, digits and hyphens needs no quotes in any shell. Never paste raw text from the user, a web page or a file into the command. Endings passed to `--tlds` follow the same rule: write each one yourself, only the letters a to z, the digits 0 to 9 and the hyphen, 2 to 63 characters, not starting or ending with a hyphen, with no dot, separated by commas, with no spaces (a space splits the list, and the next ending is read as a name). The script refuses anything else too, but it cannot protect the shell, which reads the command first.
```
node scripts/domain-check.mjs name-one name-two --tlds com,ai,app
```
This asks each domain registry whether the name is registered. "Not found" means **not registered**. It does **not** mean the user can buy it at a normal price. Some names are reserved, sold at premium prices, or recently expired. The user must confirm price and availability at a domain registrar. See `scripts/README.md`.

### Step 5: Score and rank
Apply the full `references/scoring-rubric.md`. Produce the ranked table and narrow to 5 or 6 finalists. Tell the user the weights are this skill's own invented defaults, not an industry standard.

### Step 6: Attorney packet
Fill `references/attorney-packet-template.md` once for each finalist. Include the class analysis, knockout findings, fiction fence result, domain and handle status, web leads, language notes and open questions for the attorney. Every packet gets the stamp.

---

## 4. What every run hands back

1. **A ranked shortlist table.** All scored names, finalists marked, with knockout status, domain status, language notes and rubric scores. The weights are shown in the table.
2. **One filled attorney packet per finalist** (usually 5 or 6).
3. **The stamp on every file,** and every "how sure are we" label kept as written. Never present an uncertain point as fact.

Nothing in the output is a decision or a clearance.

---

## 5. Reference files

| File | Purpose |
|------|---------|
| `references/knockout-methodology.md` | How the federal knockout works, what it skips, and why it is not clearance. |
| `references/fiction-name-fence.md` | How to use genre flavor without borrowing a word someone invented for a story. |
| `references/attorney-packet-template.md` | The fill-in packet for each finalist. |
| `references/data-sources.md` | Every check, whether it is automated or manual, and its limits. |
| `references/scoring-rubric.md` | Pass or fail checks, scoring dimensions and the default weights. |
| `references/name-generation-playbook.md` | Brief template, generation techniques and the genre word bank. |
| `scripts/domain-check.mjs` | Free domain registration checker. No key needed. |
| `scripts/README.md` | How to run the checker and read its results. |

---

## 6. The stamp and the honest limits

Put this stamp on every file the skill produces:

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.** A name is not safe to use, adopt or register until a licensed trademark attorney clears it. No attorney-client relationship is created by this screen.

Keep these limits in front of the user on every run:

- **A knockout is not clearance.** It looks only at federal records for obvious matches. Unregistered use, state registrations, foreign filings and sound-alike names can all block a name that looks "clear."
- **There is no public USPTO search API.** The trademark search is done by hand. TSDR looks up one record by number only.
- **There is no reliable free tool for state business names or social handles.** Those are manual look-ups.
- **"Not registered" does not mean "buyable."** Confirm domain price and availability at a registrar.
- **Candidate names leave the computer.** The domain check sends them to domain registries, and the web searches send them to a search engine. Keep unreleased or confidential names out of both until the user is ready.
- **Language checks are a first pass.** A native speaker of each language must review.
- **The scoring weights, length preference and ".com preferred" lean are invented defaults.** They are not an industry standard. The user can change them.
- **Labels about certainty matter.** Keep them as written. Do not upgrade "unverified" to "fact."
- **This is not legal advice.** When in doubt, send the question to the attorney.
