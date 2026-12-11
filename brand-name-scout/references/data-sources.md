# Data Sources: every check the skill runs, and how

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.** A name is not safe to use, adopt or register until a licensed trademark attorney clears it.

This file lists what the skill can actually check, how, at what cost, and how reliably. Where a check is done by hand, it says **MANUAL.** Where no good tool exists, it says so. The skill never claims coverage it does not have.

Websites and services change. This file was written in 2026. Check that each link and limit still holds before relying on it.

**Short forms used here:** RDAP = Registration Data Access Protocol (the modern way to look up who has registered a domain; it replaces WHOIS). USPTO = United States Patent and Trademark Office. TSDR = Trademark Status and Document Retrieval. API = a way for a program to ask a service for data.

**Certainty labels** (keep them; do not upgrade):
`CHECKED` (read on an official source) · `REPORTED` (from one secondary source; confirm before relying) · `GAP` (no reliable tool found).

---

## The four checks at a glance

| Check | How | Automated? | Free? | Key needed? | Reliability |
|---|---|---|---|---|---|
| **1. Domain** | Registry RDAP look-up | **Yes** (`../scripts/domain-check.mjs`) | Yes | No | Good for "registered or not." **Cannot** tell you price or whether you can buy it. |
| **2. Trademark** | `tmsearch.uspto.gov` by hand, plus TSDR look-up by number | **No search API**, so MANUAL | Yes | TSDR: yes | A screen only. **Never** equals clearance. |
| **3. State business name** | Each state's business search site | **No**, MANUAL | Usually | No | One state at a time. `GAP` |
| **4. Social handles** | Multi-site checkers plus each platform | **No**, MANUAL | Yes | No | First pass only. `GAP` |

A name is only a real candidate when all four look clear. It is only **safe to adopt** after a licensed attorney clears it.

---

## Check 1: Domains

### 1a. The free, no-key method: IANA RDAP list `CHECKED`

The Internet Assigned Numbers Authority (IANA) publishes one file that maps each domain ending (`.com`, `.ai` and so on) to the registry server that answers RDAP questions for it. The method is described in RFC 9224.

```
https://data.iana.org/rdap/dns.json
```

No key. No cost. The domain checker script uses it.

**How the check works:**
1. Download the list once and match each domain ending to its registry server.
2. For each candidate, ask that server about `name.ending`.
3. Read the answer:

| Answer | Meaning |
|---|---|
| `404` (not found) | **AVAILABLE**, meaning not registered (see the caveat below) |
| `200` (found) | **REGISTERED** |
| `3xx` (redirect) | The registry points elsewhere, so the name exists: **REGISTERED** |
| `429` (too many requests) | **UNKNOWN.** Wait and try again. |
| anything else, no server for that ending, or timeout | **UNKNOWN** |

**Gap you will hit right away.** Not every ending is in the IANA list. When we checked the list on December 8, 2026 (list dated December 2, 2026), `.com`, `.net`, `.org`, `.ai`, `.app` and `.dev` were listed, and **`.io` and `.co` were not.** For endings that are not listed, the script honestly says UNKNOWN. Check those by hand at a registrar.

### 1b. The big caveat: registered is not the same as buyable

> **RDAP tells you whether a name is REGISTERED. It does NOT tell you whether you can BUY it, or for how much.**

A name can come back "not found" and still not be available at a normal price:
- **Reserved:** the registry holds it back and will not sell it.
- **Premium:** the registry sells it, but at a much higher price.
- **Recently expired:** it may be in a waiting period where it cannot be registered yet, and the old owner may reclaim it.

**The right approach:** use the free RDAP check for the quick "is anyone on this name?" pass. Then confirm real price and availability at a domain registrar before calling any name "buyable." The script prints this warning on every run. Never turn "AVAILABLE" into "buy it."

### 1c. Registrar APIs (optional, needs an account)

Many domain registrars (for example Cloudflare, Porkbun and Namecheap) offer APIs that show real price and availability. Each needs an account and an API key, and each has its own sign-up rules that change over time. **None is wired into this skill.** If you want automated price checks, read the registrar's current API documentation first.

**Security rule:** keep any API key in an environment variable or a secrets manager. Never put it in a file, a chat, a log or a code repository.

### 1d. Manual links (domains)
- RDAP direct, for `.com`: `https://rdap.verisign.com/com/v1/domain/EXAMPLE.com`
- Or search the name on any domain registrar's website.

---

## Check 2: Trademark (knockout screen only)

> **There is NO public full-text trademark SEARCH API from the USPTO.** This check is **MANUAL** for the search step. Do not claim otherwise.

A knockout is a fast first check of USPTO federal registered and pending marks for same or near-same names in the relevant classes. It gives a rough go or no-go, **not** clearance. It skips unregistered use, state trademarks, foreign filings and sound-alike names. See `knockout-methodology.md`.

### 2a. `tmsearch.uspto.gov`: the manual search `CHECKED (tool); syntax REPORTED`

The old TESS system was retired on November 30, 2023, and replaced by the USPTO's Trademark Search at `tmsearch.uspto.gov`. It has a basic mode and an expert mode. You use it in a browser.

- **Basic mode:** type the name. Review live and dead marks. Write down the serial or registration number of any close hit.
- **Expert mode:** lets you limit a search by class and by live or dead status, and use wildcards. **The exact syntax changed when TESS was replaced. Use the current USPTO search help page; do not rely on syntax from older guides.** `REPORTED`
- The Nice Classification has **45 classes (34 goods, 11 services).** Search your class plus related classes.
- **Link:** open `https://tmsearch.uspto.gov/` and search in the page. There is no stable, documented link format for full searches.

### 2b. TSDR: status look-up by number, not search `CHECKED`

TSDR has a free official API, but it **looks up one record by its serial or registration number.** Use it to get the status of a mark you already found by hand. It cannot search by name.

- **Access:** you must register for an API key.
- **Rate limits** (USPTO TSDR FAQ, read December 2026): 60 requests per API key per minute; 4 per minute for PDF and ZIP downloads. These can change.
- **Link for a status page by serial number:** `https://tsdr.uspto.gov/#caseNumber=SERIAL&caseType=SERIAL_NO&searchType=statusSearch`

### 2c. Bulk data: out of scope

The USPTO offers free bulk trademark data downloads (key required) through its Open Data Portal at `https://data.uspto.gov/`. Building a local searchable copy is a large software project. This skill does not do it.

---

## Check 3: State business names (MANUAL) `GAP`

> **No reliable free public tool was found for searching state business-entity names.** This check is a **MANUAL** look-up, plus optional web search.

**Why it matters.** A federal trademark search does **not** cover state trademark registrations or business names already registered with a state. Check each state where the business will be formed or will operate.

**How (manual):**
1. Search the web for `"<state> Secretary of State business entity search"` and open the official `.gov` site.
2. Search the exact name and close versions. Note active businesses and reserved names.
3. Repeat for each state that matters. This takes judgment, not a yes or no button.

---

## Check 4: Social handles (MANUAL) `GAP`

> **No confirmed free API for social handle availability.** Multi-site checkers are web tools you use by hand. Do not claim automated coverage.

**How (manual):**
1. Run the shortlist through a multi-platform handle checker for a quick first pass.
2. **Check each important platform directly.** Checkers can be out of date or wrong. The platform itself is the real answer.

**Direct platform links** (replace HANDLE):
- Instagram: `https://www.instagram.com/HANDLE/`
- X: `https://x.com/HANDLE`
- YouTube: `https://www.youtube.com/@HANDLE`
- TikTok: `https://www.tiktok.com/@HANDLE`
- LinkedIn company page: `https://www.linkedin.com/company/HANDLE`

A "page not found" is a good sign the handle may be free, but **not a guarantee.** Some names are reserved or blocked.

---

## Summary: free or paid, automated or manual

| Check | Cost | Method | Reliability | Built into skill? |
|---|---|---|---|---|
| Domain: registered or not | Free | **Automated** (`domain-check.mjs`) | Good, but UNKNOWN for endings not in the IANA list | **Yes** |
| Domain: buyable and real price | Varies | Registrar website or API (needs account) | Good when set up | No |
| Trademark: search by name | Free | **MANUAL** (`tmsearch.uspto.gov`) | Screen only; never clearance | Manual |
| Trademark: status by number | Free (key) | TSDR API | Good for a known record | Optional |
| State business name | Usually free | **MANUAL**, one state at a time | One state at a time | Manual |
| Social handles | Free | **MANUAL** | First pass only | Manual |

**The one automated check is domain "registered or not."** Everything else is a manual step or an optional keyed API.

---

## Security note
Any API key (registrar, TSDR, bulk data) **lives in an environment variable or a secrets manager only.** Never put it in a file, print it, log it or commit it. The one script in this skill (`domain-check.mjs`) uses **no key**, only reads public data, and only contacts registry servers named in the IANA list. It sends those servers the candidate names, so keep unreleased or confidential names out of it until you are ready (see `../SKILL.md`, step 4(e)). See `../scripts/README.md`.

---

## Tips from earlier use (observations, not re-checked)

- **Thesaurus sites:** some thesaurus websites blocked automated page reads; others loaded. Long pages may be cut off, so later word senses can be missed. Say which sources worked and which failed.
- **Domain checker rate limits:** large batches (more than about 10 names across several endings) started getting "429, too many requests" answers near the end. Keep batches to about 10 names, or re-run the UNKNOWN rows later.
- **Third-party trademark listing sites:** a web search like `"<NAME> trademark USPTO"` can surface live and pending marks through third-party listing sites. Treat these as leads only. Confirm status on the USPTO's own TSDR. `REPORTED` at best.
- **Words from constructed languages:** a constructed language's license usually covers copying its dictionary or texts. Whether a single word used as a name raises any issue is a question for your attorney.
