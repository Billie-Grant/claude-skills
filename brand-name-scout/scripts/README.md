# Brand Name Scout: `scripts/`

One script lives here. It automates the **domain check** step.

| Script | What it is | Keys or cost |
|---|---|---|
| `domain-check.mjs` | Free domain registration checker using the IANA RDAP list | **None.** No API key, no account, no `npm install`. |

> **PRELIMINARY SCREEN ONLY. NOT LEGAL CLEARANCE. NOT LEGAL ADVICE.** A name is not safe to use, adopt or register until a licensed trademark attorney clears it.

RDAP = Registration Data Access Protocol, the modern way to look up domain registrations (it replaces WHOIS). An "ending" is the part after the dot, like `.com` or `.ai`.

---

## `domain-check.mjs`

### What you need
- **Node.js version 18 or newer.** It uses features built into Node.
- **Nothing else.** No packages to install.

Check your version:
```bash
node --version      # should print v18 or higher
```

### Run it
```bash
# from the scripts/ folder
node domain-check.mjs mynewbrand otheridea --tlds com,io

# with no --tlds, it checks com, co, io, ai, net and app
node domain-check.mjs mynewbrand

# machine-readable output (JSON on stdout; the warning also goes to stderr)
node domain-check.mjs mynewbrand --json
```

The names `mynewbrand` and `otheridea` are placeholders. Use your own candidates.

**Privacy: your candidate names leave your computer.** The script sends each candidate name, along with your internet (IP) address, to the registry that runs each ending you check. Its first request, to IANA, only downloads the list of registries and carries no names. Registries can keep records of what was looked up. Keep unreleased or confidential names out of the check until you are ready to register them.

**What to type**
- One or more **bare names** (for example `mynewbrand`), with no dot and no ending. Only the letters a to z, the digits 0 to 9 and hyphens are allowed, 1 to 63 characters, not starting or ending with a hyphen. Capital letters A to Z are accepted and checked in lowercase. Anything else is rejected with a reason, never looked up, and shown back only in a cleaned, shortened form.
- **Endings for `--tlds`** follow the same rule as names: only a to z, 0 to 9 and hyphens, 2 to 63 characters, not starting or ending with a hyphen, and no dot inside. Separate them with commas and no spaces, for example `--tlds com,ai,app`. A space splits the list, and the ending after it is read as a candidate name. Capital letters are checked in lowercase, and the script removes one leading dot (`.com` becomes `com`) and any blank space around each ending before it checks. Empty entries (for example `com,,ai`, or a lone dot) are skipped, and if no ending is left, the default list is used. Anything else is rejected with a reason and never looked up.
- **Clean names and endings before they reach the command line.** Your shell reads the command before the script does, so a name containing characters such as `$`, `;`, `&`, `|` or a backtick can run something on your computer. Remove such names yourself, pass each cleaned name as its own argument (a name made only of letters, digits and hyphens needs no quotes), and never paste raw text from a web page or a file into the command.

**Options**

| Option | Meaning | Default |
|---|---|---|
| `--tlds a,b,c` | Endings to check, separated by commas, with no spaces | `com,co,io,ai,net,app` |
| `--json` | Print JSON instead of a table | off |
| `--timeout <ms>` | How long to wait for each answer, in milliseconds | `10000` (max `60000`) |
| `--concurrency <n>` | How many look-ups run at once | `5` (max `20`) |
| `-h`, `--help` | Show help | |

### Reading the results

| Status | Meaning | Registry answer |
|---|---|---|
| `AVAILABLE` | Not registered, according to the registry | `404` |
| `REGISTERED` | A registration exists (or the registry pointed elsewhere) | `200` or `3xx` |
| `UNKNOWN` | Could not tell; see the note | `429` (too many requests), other answers, no RDAP server for that ending, timeout, or network error |

Example of the table layout (made-up results):
```
DOMAIN          STATUS      NOTE
--------------  ----------  -------------------------
mynewbrand.com  REGISTERED  registration record found
mynewbrand.ai   AVAILABLE   not registered (RDAP 404)
mynewbrand.io   UNKNOWN     no RDAP server for this TLD
```

**Tip:** large batches can trigger "too many requests" (429) answers. Keep batches to about 10 names, or re-run the UNKNOWN rows later.

---

## What it proves, and what it does not

### It proves only this
Whether a domain is currently **registered**, according to the official registry for that ending.

### It does NOT prove you can buy it

> **`AVAILABLE` does not mean buyable at a normal price.**

A name can come back "not found" and still be:
- **Reserved:** the registry will not sell it.
- **Premium:** sold, but at a much higher price.
- **Recently expired:** in a waiting period; not open to register yet, and the old owner may reclaim it.

To confirm price and availability, check at a domain registrar. See [`../references/data-sources.md`](../references/data-sources.md). The script prints this warning on every run.

### A gap you will hit right away
**Not every ending is in the IANA RDAP list.** When checked on December 8, 2026, **`.io` and `.co` were not in the list**, so the script returns `UNKNOWN` for them instead of guessing. For those, check by hand at a registrar. The script never makes up an answer.

### The other checks are separate
The domain check is one of four checks. The other three are **not** automated here and are mostly **MANUAL**:

1. **Trademark knockout.** There is no public USPTO (United States Patent and Trademark Office) search API. Search by hand at `tmsearch.uspto.gov`. See `../references/knockout-methodology.md`.
2. **State business name.** Search each state's official business-entity site by hand. See `../references/data-sources.md`.
3. **Social handles.** Check by hand on each platform.

A clean `AVAILABLE` says nothing about any of these. A name is only a real candidate when all four look clear, and it is only **safe to adopt** after a licensed attorney clears it.

---

## Security notes (for reviewers)

`domain-check.mjs` is written to avoid being tricked into contacting servers it should not (SSRF, server-side request forgery):
- The **only** address written into the code is the IANA list (`https://data.iana.org/rdap/dns.json`). Every other address it contacts comes **from that list**, and is checked again to be `https://` with a public host name.
- **Nothing you type is ever used as a server address.** Names and endings are strictly checked. An ending is only looked up if the IANA list names a server for it.
- **Redirects are not followed** for domain look-ups. A redirect is read as "the name exists."
- **The IANA list download follows a redirect only to `https://data.iana.org`**, and at most 3 times. A redirect to any other host, to `http://` or to another port is refused before that address is contacted, and the run stops.
- **Names and endings are checked before any look-up.** A name or an ending with any character other than a to z, 0 to 9 or a hyphen, or with a hyphen at either end, is rejected, even if it would turn into a valid value when lowercased. Endings listed in the IANA file pass the same check.
- **Clean exit.** The script sets its exit code and returns instead of calling `process.exit()`, so output sent to a pipe or file is not cut off.
- The number of look-ups at once is capped, every look-up has a time limit, and "too many requests" and network errors are handled without crashing.
- **No secrets, no logins, no file writes.** It only reads public data and prints to the screen.
- **Known limit:** if an IANA-listed registry host name itself were redirected at the DNS level, this script would not detect it. The script trusts IANA, reached over HTTPS.
