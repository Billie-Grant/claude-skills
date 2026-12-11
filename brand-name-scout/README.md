# Brand Name Scout

A Claude Code skill that helps you **come up with names** for a business, product or project, **screen out the obvious problems early**, and **hand a clean packet to a trademark attorney.**

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.**
> This skill does not tell you a name is safe to use. Only a licensed trademark attorney can clear a name. Using this skill does not create an attorney-client relationship with anyone. Laws, websites and tools change; this skill was written in 2026 and focuses on United States federal trademark records.

If you have received a cease-and-desist letter, are in a dispute, or face a filing deadline, contact a trademark attorney now. Do not use this tool for that.

**Privacy: your candidate names leave your computer.** The domain check sends each name to domain registries, and the web-search step sends names to a search engine. Keep unreleased or confidential names out of the look-ups until you are ready. Details are under "Limits" below.

---

## What it is

Naming something is fun until you find out the name is taken. This skill helps you:

- **generate** lots of name ideas, including space, science and myth-flavored words that do not borrow from famous stories;
- **throw out** names that are plainly taken or risky, before you get attached;
- **check domains** for free with a small script;
- **rank** the survivors with a simple, visible scoring sheet; and
- **prepare one packet per finalist** for a trademark attorney, so their review is faster and cheaper.

The skill never picks the winner for you. You choose, and an attorney clears.

---

## How it works

It walks through six steps:

1. **Brief.** What the name must say, who will hear it, what you sell, and what is off limits.
2. **Generate.** Hundreds of ideas using six techniques and a genre word bank.
3. **First cut.** Cut to about 15 to 25 names: easy to say and spell, good meaning, and a first check in each language your audience speaks.
4. **Screen.**
   - A "fiction fence" that drops words invented for a story or franchise.
   - A **manual** search of the USPTO's free trademark search site. There is no public search API, so this step is done by hand in a browser.
   - Web searches for businesses already using the name.
   - **Manual** links for state business names and social handles.
   - A **free, automatic** domain check. It sends your candidate names to domain registries (see "Limits").
5. **Score and rank.** Narrow to 5 or 6 finalists.
6. **Attorney packet.** One filled packet per finalist, with a clear stamp that it is a preliminary screen.

Every file it produces is stamped "preliminary screen, not legal clearance, not legal advice."

---

## When to use it

- You are naming a new business, product, app, service or side project.
- You want to know if a name "looks taken" before you spend money on it.
- You want a genre-flavored name (space, sci-fi, fantasy, myth) and want to avoid borrowing from a famous franchise.
- You want to check a batch of domains quickly.
- You are about to talk to a trademark attorney and want to bring organized notes.

**Do not use it** as a substitute for an attorney, as proof that a name is free, or for names you plan to use outside the United States without also getting advice for those countries.

---

## Install

It is a folder you drop in. No build step.

1. Copy the whole `brand-name-scout` folder into your Claude Code skills folder. For a personal install that is usually `~/.claude/skills/`. For one project only, use `.claude/skills/` inside that project.
2. Start Claude Code. It finds the skill from the folder.

**To remove it:** delete the `brand-name-scout` folder.

The domain checker needs **Node.js 18 or newer.** It uses only built-in features, so there is nothing to `npm install`. See `scripts/README.md`.

---

## Quick start

1. Tell Claude what you are naming. For example: *"Help me name a new mobile dog-grooming business. Friendly, easy to spell, not cheesy. I want a .com if possible. My customers speak English and Spanish."*
2. Claude asks a few brief questions, then generates and cuts the list.
3. For the survivors, it runs the fiction fence, walks you through the manual trademark search, searches the web, and checks domains:
   `node scripts/domain-check.mjs mynewbrand otheridea --tlds com,ai`
4. You get a **ranked table** of 5 or 6 finalists and **one attorney packet per finalist.**
5. You pick a direction and take the packet to a licensed trademark attorney.

That last step is not optional. This skill gets you to the attorney better prepared. It does not replace the attorney.

---

## Limits (please read)

- **Not legal clearance and not legal advice.** A search, even a perfect one, cannot clear a name. In the United States, a business can have rights in a name just by using it, with no government record at all.
- **The trademark search is manual.** The USPTO has no public search API for its trademark search site. The skill can guide you, but a person does the search in a browser.
- **State business names and social handles are manual.** No reliable free tool was found.
- **"Not registered" is not "buyable."** A domain the checker calls AVAILABLE can still be reserved, premium-priced or recently expired. Confirm at a registrar.
- **Your candidate names leave your computer.** The domain check sends each name, along with your internet (IP) address, to the registry that runs each domain ending you check. (Its first request, to IANA, carries no names.) The web-search step sends names to a search engine. Registries and search engines can keep records of what was looked up. Keep unreleased or confidential names out of these look-ups until you are ready to register them.
- **Names are cleaned before any look-up.** Only the letters a to z, the digits 0 to 9 and the hyphen are allowed, 1 to 63 characters. The skill tells Claude to leave out any name with other characters and never to paste raw text into a command, and the checker refuses anything else.
- **Some domain endings are not covered.** When checked in December 2026, `.io` and `.co` were not in the public RDAP list, so the checker says UNKNOWN for them.
- **Language checks are a first pass.** Machine translation and AI make mistakes. A native speaker of each language must review.
- **The scoring weights are invented defaults.** No tested industry weights exist that we found. Change them to fit your project.
- **The genre word bank's notes are rough impressions, not search results.** Every word still needs every check.
- **Example words from famous stories are illustrations only.** The skill makes no claim about who owns them or whether they are registered. Search the USPTO yourself.
- **United States focus.** Other countries have their own rules and registers.

---

## Credits

- **Naming workflow:** a common professional sequence, adapted for this skill. The original research drew on published naming-process advice by Rob Meyerson, author of *Brand Naming: The Complete Guide to Creating a Name for Your Company, Product, or Service.* The step list in this skill is our adaptation, not a quote.
- **Scoring dimensions:** informed by naming guides from branding firms, including Labbrand, Identity Bureau and JustCreative. The weights are this skill's own invention.
- **Trademark search syntax:** the original research used a guide from Alt Legal as a starting point. Check the current USPTO help pages.
- **Official sources used:** the United States Patent and Trademark Office (trademark search site, TSDR, TMEP references); WIPO (Nice Classification); IANA (RDAP list); RFC 9224 (how the RDAP list works).
- Court cases and statutes are cited in the reference files. They are public law.

---

## License

MIT. See `LICENSE` in this folder.
