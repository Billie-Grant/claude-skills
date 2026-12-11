# Knockout Method: what a preliminary trademark screen does and does not do

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.** A name is not safe to use, adopt or register until a licensed trademark attorney clears it. No attorney-client relationship is created by this screen.

This file is written for someone who is not a lawyer. It explains what the knockout step does, what it leaves out, and why the gap is an attorney's job. It covers United States federal records only.

---

## 1. The short version

A **trademark knockout** is a fast, cheap first check. It looks in the records of the United States Patent and Trademark Office (**USPTO**, the federal agency that registers trademarks) for names that are the same as yours, or very close, in the same kind of business.

Its only job is to knock out obvious losers early, so nobody falls in love with a name that is plainly taken. It gives a rough go or no-go.

It does **not** tell you a name is available, safe or registrable. That is called **clearance**, and only a licensed trademark attorney can do it.

Think of it this way: a knockout is like checking whether the lights are on in a house you want to buy. Useful and fast. Nowhere near enough to close the deal.

---

## 2. What the knockout checks

- **Registered marks and pending applications** on the federal register. A pending application can still block you, so both matter.
- **Same and near-same names:** same spelling, plus obvious close versions (an extra letter, a hyphen, a common misspelling, singular or plural).
- **In the right class, plus related classes.** The international Nice Classification sorts all goods and services into **45 classes: 34 for goods and 11 for services.** Trademark rights usually follow the goods or services you actually sell. So the screen focuses on your class, plus neighboring classes the USPTO treats as related. For example, a software product and a software service can conflict even though they sit in different classes.

That is the whole footprint. Anything outside it, the knockout does not see.

---

## 3. What the knockout leaves out on purpose

These are not bugs. They are the limits of any database search, and a real conflict can hide in each one.

| Left out | What it means | Why it matters |
|---|---|---|
| **Unregistered ("common law") use** | In the United States, a business can gain trademark rights by using a name, with no registration at all. | This is the big one. A name can look clear on the federal register and still belong to an earlier user you cannot see. |
| **State trademark registrations** | Each state runs its own register. | A state registration will not show up in a federal search. |
| **Foreign filings** | Marks registered in other countries. | Matters as soon as you sell or market across a border. |
| **Sound-alike names** | Names that sound alike but are spelled differently enough that a text search misses them. | How a name sounds is part of the legal test, but a text search cannot reliably catch it. |

**In plain words:** a clean knockout means "nothing obvious showed up in the one place we looked." It does not mean "this name is free."

---

## 4. Why a knockout can never equal clearance

**Reason one: rights come from use.** An earlier user of a name can have rights and can bring a claim against you with no USPTO record at all. A knockout searches records. An earlier user may leave no record to find. So no knockout, however clean, can rule out the kind of conflict that most often surprises new business owners.

**Reason two: the real question is a judgment, not a look-up.** Whether a name is "likely to cause confusion" with another is decided by weighing many factors on the specific facts (see section 5). A tool can gather inputs. It cannot make the judgment. Making that judgment is what a licensed trademark attorney does, and it is what "clearance" means.

> **Bottom line:** the knockout saves the attorney's time and your money by removing obvious losers first. It is the start of the work, never the end. Treat every "pass" as "worth paying an attorney to check," never as "cleared."

---

## 5. The confusion factors, and why only two can be roughly automated

When someone applies to register a trademark, the USPTO decides whether it is likely to be confused with an earlier mark by weighing a list of factors from the case *In re E. I. du Pont de Nemours & Co.*, 476 F.2d 1357 (C.C.P.A. 1973). (C.C.P.A. stands for the Court of Customs and Patent Appeals.) The USPTO's examining attorneys and its Trademark Trial and Appeal Board (the Board) use these factors. The Federal Circuit, the court that hears appeals from the Board, reviews the Board's decisions under the same factors. A court hearing a trademark infringement lawsuit may use its own list, which can be similar but not identical. Ask your attorney which test would apply to you. The factors are weighed, not counted. One strong factor can decide a case, and not every factor applies every time.

> **Source note:** the case name, court, year and citation were checked in December 2026 against a third-party case-law site's copy of the opinion and against the USPTO's Trademark Manual of Examining Procedure (TMEP) section 1207.01 (May 2024 edition, read through a third-party copy). The U.S. Supreme Court describes the Board applying these factors, and one regional appeals court using "similar, but not identical" ones, in *B&B Hardware, Inc. v. Hargis Industries, Inc.*, No. 13-352 (U.S. Mar. 24, 2015). The Federal Circuit describes reviewing the Board's findings on each factor in *Naterra International, Inc. v. Bensalem*, No. 2022-1872 (Fed. Cir. Feb. 15, 2024). Both were read through public copies. The list below was compared with the third-party copy of the opinion's factor list and matches it in substance, but we **could not read the full opinion from an official source.** So the list is a **plain-English paraphrase, UNVERIFIED against the official opinion text.** For the official wording, ask your attorney or check TMEP section 1207.01.

The 13 factors, paraphrased:

1. How similar the marks are overall: look, sound, meaning and overall impression.
2. How related the goods or services are.
3. Whether they are sold through similar channels.
4. How buyers shop: quick impulse buys or careful, expensive purchases.
5. How famous the earlier mark is.
6. How many similar marks are already in use on similar goods.
7. Whether there has been any actual confusion.
8. How long both marks have been used side by side without confusion.
9. How many kinds of goods a mark is or is not used on (for example, a company-wide "house" mark, a family of related marks, or a single product's mark).
10. Any dealings between the two owners, such as a consent agreement.
11. How far the applicant can stop others from using the mark.
12. How much potential confusion there is: tiny or large.
13. Any other relevant fact.

**What the skill can and cannot do:**

| Factor | Can the skill estimate it? | Why |
|---|---|---|
| **1. Similar marks** | Partly | Text matching roughly covers how names look. Sound and meaning are only roughly covered. |
| **2. Related goods** | Partly | Class overlap is a rough stand-in for related goods. |
| **3 to 13** | No | These need evidence and legal judgment the skill does not have. |

A name that looks fine on factors 1 and 2 can still be blocked by a famous earlier mark (factor 5). A close match can still be fine in a crowded field (factor 6). **Do not read a good result on factors 1 and 2 as clearance.**

---

## 6. The tools, honestly labeled

Where a step is manual, this file says **MANUAL**.

### 6.1 The federal search: MANUAL (no public search API)
- The USPTO's public search site is **tmsearch.uspto.gov**. It replaced the old TESS system, which was retired on **November 30, 2023**. It has a basic mode and an expert mode.
- **There is no public full-text search API behind it.** The register search is a manual step done by a person in a browser. Any claim that the skill "automatically searches the USPTO" is false. Do not make it.
- **Expert-mode search syntax** (field tags for class and live or dead status, wildcards, AND/OR) was described to us by one secondary source and has changed since TESS. Check the current USPTO search help page before relying on any syntax.

### 6.2 Status look-up by number: automatable, but only by number
- The USPTO's **TSDR** service (Trademark Status and Document Retrieval) has a free API. You must register for an API key.
- It looks up **one record by its serial or registration number.** It cannot search by name or class. Use it only after the manual search finds a possible conflict.
- **Rate limits** (from the USPTO TSDR FAQ, read December 2026): 60 requests per API key per minute; 4 per minute for PDF and ZIP downloads. Limits can change. Check the FAQ.
- Keep any API key in an environment variable or a secrets manager. Never paste it into a file, a chat or a log.

### 6.3 Bulk register data: out of scope
- The USPTO offers free bulk trademark data downloads (key required). Building a local searchable copy is possible but is a large software project. This skill does not do it.

### 6.4 Everything off the federal register: web search, best effort
- To look for unregistered use, state registrations and businesses already using a name, the skill runs ordinary web searches: business names, product names, app stores, social accounts and domains in use.
- This is **best-effort triage, not coverage.** It finds some earlier users and misses others. It cannot replace a professional search. Report results as leads, never as clearance.

---

## 7. Step-by-step: knockout for one name

For each candidate, in this order. Record every result in the attorney packet (`attorney-packet-template.md`).

1. **Set the goods or services and the class.** Write one plain sentence about what the business sells. Map it to the likely class or classes, plus obvious related classes. If the class is wrong, the whole screen aims at the wrong target. When unsure, search wider and flag the class question for the attorney.
2. **Run the fiction fence first** (`fiction-name-fence.md`). If the name is a word invented for a story or franchise, it is a **HARD-BLOCK.** Stop. A clean database search does not rescue it.
3. **Manual federal search on tmsearch.uspto.gov.** Search the exact name, then close versions (spelling, hyphen, singular or plural, common misspellings), in the relevant classes. Record each meaningful hit: the mark, serial or registration number, live or dead, owner, and class. *A person runs this in a browser.*
4. **Confirm close hits by number with TSDR** to get current status. Stay within the rate limits.
5. **Web-search for unregistered use:** businesses, products, apps, domains in use, social accounts. Record leads as leads.
6. **Check sound-alikes.** Say the name out loud, list obvious sound-alikes, and search those too. This is never complete.
7. **Give a triage rating, not an opinion:**
   - **PASS TO ATTORNEY:** nothing obvious showed up. Worth paying an attorney to check.
   - **CAUTION:** a possible conflict, or a fence CAUTION word. Needs attorney judgment before any spending.
   - **LIKELY CONFLICT (drop it, or ask the attorney before spending anything):** a same or near-same live mark in the class, or a fence HARD-BLOCK.
   This rating has **no legal weight.** Say so.
8. **Fill the attorney packet** with all findings, numbers, statuses, web leads, the fence result and the stamp.

---

## 8. Stamp for every knockout file

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.**
> This screen looked only for obvious, close matches on the USPTO federal register in the relevant classes. It did **not** check unregistered use, state registrations, foreign filings or sound-alike names. Any of those can block a name that passes this screen. **An earlier user with no USPTO record can still stop you.** A name is **not safe to use, adopt or register** until a **licensed trademark attorney** runs a full search and clears it. No attorney-client relationship is created by this screen.

---

### How sure are we? (keep these labels)
- A knockout is not clearance; unregistered earlier users can block you: widely stated by intellectual property law firms. General background, not legal advice.
- The confusion-factor list and *In re E. I. du Pont de Nemours & Co.*, 476 F.2d 1357 (C.C.P.A. 1973): case name, court, year and citation checked against a third-party copy of the opinion and a copy of TMEP section 1207.01, December 2026. **Factor wording is a paraphrase, UNVERIFIED against the official opinion text.** No citator (a service that checks whether a case is still good law) was run.
- Who uses the factors: the USPTO and its Board (TMEP section 1207.01; *B&B Hardware*, U.S. Supreme Court, 2015) and the Federal Circuit on appeal from the Board (*Naterra*, Fed. Cir. 2024), read through public copies, December 2026. Infringement courts may use their own similar lists; which test applies to a user is a question for the attorney.
- Nice Classification has 45 classes (34 goods, 11 services): WIPO statement, seen through a search summary of WIPO pages, December 2026.
- TESS retired November 30, 2023; tmsearch.uspto.gov replaced it; no public search API: USPTO pages, seen through a search summary, December 2026.
- TSDR is look-up by number, needs a key, 60 per minute and 4 per minute for PDF/ZIP: read directly on the USPTO TSDR FAQ, December 2026.
- Expert-mode syntax: **one secondary source, UNVERIFIED.** Check USPTO help.
- State, social and unregistered-use checks by web search only: **no reliable free tool found.** Best effort, not coverage.
