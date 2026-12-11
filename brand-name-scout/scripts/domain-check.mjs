#!/usr/bin/env node
// @ts-check
/*
 * domain-check.mjs - keyless domain availability screener for Brand-Name-Scout
 * ---------------------------------------------------------------------------
 * WHAT IT DOES
 *   Given one or more candidate LABELS and a list of TLDs (top-level domains),
 *   it asks each TLD's authoritative RDAP (Registration Data Access Protocol,
 *   RFC 9224 / RFC 9082) server whether the domain object exists:
 *       HTTP 404  -> object not found        -> AVAILABLE (see hard caveat below)
 *       HTTP 200  -> registration record     -> REGISTERED
 *       HTTP 3xx  -> registry referral        -> REGISTERED (object exists)
 *       anything else / no RDAP for TLD / net error -> UNKNOWN
 *
 * WHY RDAP (and no API key)
 *   The IANA RDAP bootstrap file (https://data.iana.org/rdap/dns.json) maps
 *   every delegated TLD to its authoritative RDAP base URL. It is free, keyless,
 *   and canonical. This is the free ~90% backbone of the domain gate.
 *
 * >>> HARD CAVEAT - REGISTERED IS NOT THE SAME AS BUYABLE <<<
 *   RDAP tells you whether a name is REGISTERED, NOT whether it is BUYABLE at a
 *   normal price. A name can return 404 ("not found") and STILL be:
 *     - registry-RESERVED (never sold),
 *     - a registry PREMIUM name (sold, but at a high tiered price),
 *     - in a grace / redemption / pending-delete period (not freely registrable).
 *   To confirm a name is actually purchasable AND at what price you MUST check a
 *   registrar API (Cloudflare / Porkbun / Namecheap). See references/data-sources.md.
 *   This script prints that caveat with every run. Do not launder "AVAILABLE"
 *   into "buy it."
 *
 * SECURITY POSTURE (design intent; review it yourself before relying on it)
 *   - SSRF-safe: the ONLY hardcoded fetch target is the IANA bootstrap URL. Every
 *     other URL we fetch is a registry RDAP base that came OUT of that bootstrap
 *     file, re-validated to be https:// with a public (non-internal) hostname.
 *     No user-supplied string is ever used as a fetch host.
 *   - Registry look-ups do NOT follow redirects (redirect:'manual'); a redirect
 *     to an internal address can't be chased. A 3xx is simply read as "object
 *     exists".
 *   - The IANA bootstrap fetch follows a redirect only when the new address is
 *     https on the same host as BOOTSTRAP_URL (data.iana.org), and only a few
 *     times. A redirect anywhere else is refused and the run stops.
 *   - Every LABEL is validated to a strict host-label pattern (ASCII letters,
 *     digits, hyphen, 1 to 63 characters) BEFORE it is lowercased; a value that
 *     fails is rejected, never fetched, and is shown back only in a cleaned,
 *     shortened form.
 *   - Every TLD, whether passed with --tlds or listed in the IANA file, passes
 *     the same strict check as a label (2 to 63 characters, no hyphen at either
 *     end). A TLD must also be a key in the IANA bootstrap map or it is UNKNOWN -
 *     we never construct a host from an unknown TLD.
 *   - Concurrency is capped; every request has an AbortController timeout;
 *     HTTP 429 and network errors are handled without crashing.
 *   - No secrets, no credentials, no writes. Read-only network + stdout.
 *   RESIDUAL (documented, not defended): DNS-level rebinding of a legitimate
 *   IANA-listed RDAP hostname is out of scope; the trust root is IANA over HTTPS.
 *
 * REQUIREMENTS: Node.js v18+ (built-in global fetch + AbortController). ZERO npm deps.
 *
 * USAGE
 *   node domain-check.mjs mynewbrand otheridea --tlds com,io
 *   node domain-check.mjs mynewbrand --json
 *   node domain-check.mjs --help
 */

'use strict';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** The ONE hardcoded fetch target. Canonical IANA RDAP bootstrap (RFC 9224). */
const BOOTSTRAP_URL = 'https://data.iana.org/rdap/dns.json';

/** The only host a bootstrap redirect may point to (taken from BOOTSTRAP_URL). */
const BOOTSTRAP_HOST = new URL(BOOTSTRAP_URL).hostname;

/** Most same-host redirects the bootstrap fetch will follow before giving up. */
const MAX_BOOTSTRAP_REDIRECTS = 3;

/** Default TLDs to screen when --tlds is not supplied. */
const DEFAULT_TLDS = ['com', 'co', 'io', 'ai', 'net', 'app'];

/**
 * Strict label guard. The coarse pattern is /^[a-z0-9-]{1,63}$/. We keep that as
 * the coarse gate, then additionally reject leading/trailing hyphens, which are
 * invalid in a DNS host label. A dot in the input fails this on purpose - pass a
 * bare label plus --tlds, not a full domain.
 */
const LABEL_COARSE_RE = /^[A-Za-z0-9-]{1,63}$/;

/** Longest rejected input echoed back to the user, after cleaning. */
const MAX_SHOWN_CHARS = 64;

/**
 * TLD guard: ASCII letters/digits/hyphen (covers punycode IDN TLDs like xn--…).
 * Applied to the raw value BEFORE lowercasing, like LABEL_COARSE_RE.
 */
const TLD_RE = /^[A-Za-z0-9-]{2,63}$/;

const DEFAULTS = {
  timeoutMs: 10000, // per-request timeout
  concurrency: 5,   // max simultaneous RDAP requests
  retries429: 1,    // extra attempts on HTTP 429 (rate limited)
};

const STATUS = {
  AVAILABLE: 'AVAILABLE',
  REGISTERED: 'REGISTERED',
  UNKNOWN: 'UNKNOWN',
};

const CAVEAT_LINES = [
  'CAVEAT: "AVAILABLE" here means NOT REGISTERED per RDAP - it does NOT mean buyable.',
  'Registry-reserved, premium-priced, and redemption/grace names can read as "not found"',
  'yet cost far more than standard or not be registrable at all. Confirm real price and',
  'purchasability with a registrar API (Cloudflare / Porkbun / Namecheap) before you commit.',
  'Trademark, state-entity, and social-handle checks are SEPARATE, mostly MANUAL gates.',
];

// ---------------------------------------------------------------------------
// CLI parsing (zero deps). Supports "--flag value" and "--flag=value".
// ---------------------------------------------------------------------------

/**
 * @param {string[]} argv
 * @returns {{labels:string[], tlds:string[], json:boolean, timeoutMs:number,
 *   concurrency:number, help:boolean}}
 */
function parseArgs(argv) {
  const out = {
    labels: /** @type {string[]} */ ([]),
    tlds: /** @type {string[]} */ ([]),
    json: false,
    timeoutMs: DEFAULTS.timeoutMs,
    concurrency: DEFAULTS.concurrency,
    help: false,
  };

  /** Pull an inline "=value" or consume the next argv token. */
  const readValue = (token, i) => {
    const eq = token.indexOf('=');
    if (eq !== -1) return { value: token.slice(eq + 1), next: i };
    return { value: argv[i + 1], next: i + 1 };
  };

  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (tok === '--help' || tok === '-h') {
      out.help = true;
    } else if (tok === '--json') {
      out.json = true;
    } else if (tok === '--tlds' || tok.startsWith('--tlds=')) {
      const { value, next } = readValue(tok, i);
      i = next;
      if (value) {
        // Not lowercased here: main() checks the raw characters first (see TLD_RE).
        out.tlds.push(...value.split(',').map((t) => t.trim().replace(/^\./, '')).filter(Boolean));
      }
    } else if (tok === '--timeout' || tok.startsWith('--timeout=')) {
      const { value, next } = readValue(tok, i);
      i = next;
      const n = Number(value);
      if (Number.isFinite(n) && n > 0) out.timeoutMs = Math.min(n, 60000);
    } else if (tok === '--concurrency' || tok.startsWith('--concurrency=')) {
      const { value, next } = readValue(tok, i);
      i = next;
      const n = Number(value);
      if (Number.isInteger(n) && n > 0) out.concurrency = Math.min(n, 20);
    } else if (tok.startsWith('-')) {
      // Unknown flag - warn but do not crash. Echo only a cleaned copy.
      process.stderr.write(`warning: ignoring unknown flag "${toPrintable(tok)}"\n`);
    } else {
      // Positional argument = candidate label. Not lowercased here: validateLabel
      // checks the raw characters first, so a non-ASCII letter that lowercases to
      // ASCII (for example the Kelvin sign) is rejected instead of silently
      // turning into a different name.
      out.labels.push(tok.trim());
    }
  }

  if (out.tlds.length === 0) out.tlds = [...DEFAULT_TLDS];
  // De-dupe while preserving order.
  out.tlds = [...new Set(out.tlds)];
  out.labels = [...new Set(out.labels)];
  return out;
}

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------

/**
 * Make untrusted input safe to print: every character outside printable ASCII
 * (control codes, terminal escape sequences, non-ASCII) becomes "?", and the
 * result is cut to MAX_SHOWN_CHARS.
 * @param {string} raw
 */
function toPrintable(raw) {
  const s = String(raw ?? '').replace(/[^\x20-\x7e]/g, '?');
  return s.length > MAX_SHOWN_CHARS ? `${s.slice(0, MAX_SHOWN_CHARS)}...` : s;
}

/**
 * The one rule for every DNS part that comes from outside the code: a candidate
 * label, an ending given with --tlds, or an ending listed in the IANA file.
 * The raw characters are checked BEFORE lowercasing: no dot, only ASCII letters,
 * digits and hyphen, the length the pattern allows, and no hyphen at either end.
 * Returns { ok:true, value } or { ok:false, reason, shown } where shown is a
 * cleaned copy of the input that is safe to print.
 * @param {string} raw
 * @param {RegExp} pattern  LABEL_COARSE_RE or TLD_RE
 * @param {{empty:string, dot:string, chars:string, hyphen:string}} why  reject reasons
 */
function checkDnsPart(raw, pattern, why) {
  const input = String(raw ?? '');
  const reject = (reason) => ({ ok: false, reason, shown: toPrintable(input) });
  if (!input) return reject(why.empty);
  if (input.includes('.')) return reject(why.dot);
  if (!pattern.test(input)) return reject(why.chars);
  if (input.startsWith('-') || input.endsWith('-')) return reject(why.hyphen);
  return { ok: true, value: input.toLowerCase() };
}

const LABEL_REASONS = {
  empty: 'empty label',
  dot: 'contains a dot - pass a bare label + --tlds, not a full domain',
  chars: 'invalid - only a-z, 0-9, hyphen, 1-63 chars',
  hyphen: 'label cannot start or end with a hyphen',
};

const TLD_REASONS = {
  empty: 'empty ending',
  dot: 'contains a dot - pass one ending, such as com',
  chars: 'only a-z, 0-9, hyphen, 2-63 chars',
  hyphen: 'ending cannot start or end with a hyphen',
};

/**
 * Validate a candidate label. Returns { ok:true, label } or { ok:false, reason, shown }.
 * @param {string} raw
 */
function validateLabel(raw) {
  const v = checkDnsPart(raw, LABEL_COARSE_RE, LABEL_REASONS);
  return v.ok ? { ok: true, label: v.value } : v;
}

/**
 * Validate an ending (TLD). Returns { ok:true, tld } or { ok:false, reason, shown }.
 * @param {string} raw
 */
function validateTld(raw) {
  const v = checkDnsPart(raw, TLD_RE, TLD_REASONS);
  return v.ok ? { ok: true, tld: v.value } : v;
}

/**
 * SSRF guard for RDAP base URLs pulled from the bootstrap file. Must be https,
 * and must not point at an internal / loopback / link-local / private address.
 * @param {string} raw
 * @returns {URL|null} a parsed URL if safe, otherwise null
 */
function safeRdapBase(raw) {
  let u;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.localhost')) return null;
  if (!host.includes('.') && !host.includes(':')) return null; // bare host, no dot -> suspicious
  if (isPrivateOrLoopbackHost(host)) return null;
  return u;
}

/**
 * Reject IP-literal hosts that fall in loopback / private / link-local ranges.
 * Hostnames (non-IP) that resolve to those ranges are NOT covered here - that is
 * the documented DNS-rebinding residual. This blocks the obvious literal cases.
 * @param {string} host
 */
function isPrivateOrLoopbackHost(host) {
  // IPv6 literals arrive already stripped of [brackets] from URL.hostname.
  if (host.includes(':')) {
    const h = host.replace(/^\[|\]$/g, '');
    if (h === '::1' || h === '::') return true;
    if (h.startsWith('fe8') || h.startsWith('fe9') || h.startsWith('fea') || h.startsWith('feb')) return true; // fe80::/10 link-local
    if (h.startsWith('fc') || h.startsWith('fd')) return true; // fc00::/7 unique-local
    if (h.startsWith('64:ff9b:') || h.startsWith('64:ff9b::')) return true; // 64:ff9b::/96 NAT64 (can bridge to internal IPv4)
    // IPv4-mapped / -compatible / -translated IPv6 (e.g. ::ffff:127.0.0.1, ::ffff:7f00:1,
    // ::127.0.0.1). URL normalization serializes the mapped form to hex, so re-derive the
    // embedded IPv4 and re-check it - otherwise ::ffff:169.254.169.254 (metadata) or
    // ::ffff:127.0.0.1 (loopback) would slip through as a "public" host.
    const embeddedDotted = h.match(/^::(?:ffff:)?(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/);
    if (embeddedDotted) return isPrivateOrLoopbackHost(embeddedDotted[1]);
    const embeddedHex = h.match(/^::(?:ffff:)?([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
    if (embeddedHex) {
      const hi = parseInt(embeddedHex[1], 16);
      const lo = parseInt(embeddedHex[2], 16);
      const ipv4 = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
      return isPrivateOrLoopbackHost(ipv4);
    }
    return false;
  }
  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!m) return false; // not an IPv4 literal -> treat as public hostname
  const [a, b] = [Number(m[1]), Number(m[2])];
  if (a === 10) return true;                         // 10.0.0.0/8
  if (a === 127) return true;                        // 127.0.0.0/8 loopback
  if (a === 0) return true;                          // 0.0.0.0/8
  if (a === 169 && b === 254) return true;           // 169.254.0.0/16 link-local
  if (a === 172 && b >= 16 && b <= 31) return true;  // 172.16.0.0/12
  if (a === 192 && b === 168) return true;           // 192.168.0.0/16
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  return false;
}

// ---------------------------------------------------------------------------
// Networking
// ---------------------------------------------------------------------------

/**
 * fetch() with an AbortController timeout. Never throws for timeout - resolves
 * to a thrown AbortError caught by callers.
 * @param {string} url
 * @param {RequestInit} init
 * @param {number} timeoutMs
 */
async function fetchWithTimeout(url, init, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Load + parse the IANA RDAP bootstrap and build a Map<tld, safeBaseUrl>.
 * Only https, public RDAP bases survive. Bootstrap entries look like:
 *   [ [ ["com","net"], ["https://rdap.verisign.com/com/v1/"] ], ... ]
 * @param {number} timeoutMs
 * @returns {Promise<Map<string,string>>}
 */
async function loadBootstrap(timeoutMs) {
  // Redirects are handled by hand (redirect:'manual') so that a redirect is
  // followed ONLY to https on BOOTSTRAP_HOST. Any other target is refused before
  // it is contacted: this file is the trust root for every other fetch.
  let url = new URL(BOOTSTRAP_URL);
  let res;
  for (let hops = 0; ; hops++) {
    try {
      res = await fetchWithTimeout(
        url.href,
        { headers: { Accept: 'application/json' }, redirect: 'manual' },
        timeoutMs,
      );
    } catch (err) {
      throw new Error(`could not reach IANA bootstrap (${describeErr(err)})`);
    }
    if (res.status < 300 || res.status >= 400) break;

    // A redirect: release its body, then decide whether the target is allowed.
    void res.body?.cancel()?.catch(() => {});
    if (hops >= MAX_BOOTSTRAP_REDIRECTS) {
      throw new Error('IANA bootstrap redirected too many times - refusing to trust it');
    }
    const location = res.headers.get('location');
    let next;
    try {
      next = new URL(String(location), url);
    } catch {
      next = null;
    }
    if (!location || !next || next.protocol !== 'https:' || next.hostname !== BOOTSTRAP_HOST || next.port !== '') {
      throw new Error(
        `IANA bootstrap redirected away from https://${BOOTSTRAP_HOST} - refusing to follow it`,
      );
    }
    url = next;
  }
  if (!res.ok) {
    void res.body?.cancel()?.catch(() => {});
    throw new Error(`IANA bootstrap returned HTTP ${res.status}`);
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('IANA bootstrap was not valid JSON');
  }
  if (!data || !Array.isArray(data.services)) {
    throw new Error('IANA bootstrap missing expected "services" array');
  }

  /** @type {Map<string,string>} */
  const map = new Map();
  for (const entry of data.services) {
    if (!Array.isArray(entry) || entry.length < 2) continue;
    const [tlds, bases] = entry;
    if (!Array.isArray(tlds) || !Array.isArray(bases)) continue;
    // Pick the first base URL that passes the SSRF guard.
    let chosen = null;
    for (const b of bases) {
      const safe = safeRdapBase(String(b));
      if (safe) {
        chosen = safe.href.endsWith('/') ? safe.href : `${safe.href}/`;
        break;
      }
    }
    if (!chosen) continue;
    for (const t of tlds) {
      const v = validateTld(String(t));
      if (v.ok && !map.has(v.tld)) map.set(v.tld, chosen);
    }
  }
  if (map.size === 0) throw new Error('no usable RDAP servers parsed from bootstrap');
  return map;
}

/**
 * Query one domain against its registry RDAP base.
 * @param {string} label   already-validated label
 * @param {string} tld     already-validated tld
 * @param {string} base    validated, trailing-slashed RDAP base from bootstrap
 * @param {{timeoutMs:number, retries429:number}} opts
 * @returns {Promise<{domain:string,status:string,note:string,http:number|null}>}
 */
async function checkDomain(label, tld, base, opts) {
  const domain = `${label}.${tld}`;
  // base is guaranteed safe + trailing-slashed; label/tld are strict-validated,
  // so no path traversal or host injection is possible here.
  const url = `${base}domain/${encodeURIComponent(domain)}`;

  let attempt = 0;
  // +1 so retries429 counts EXTRA attempts beyond the first.
  const maxAttempts = 1 + Math.max(0, opts.retries429 | 0);

  while (attempt < maxAttempts) {
    attempt++;
    let res;
    try {
      res = await fetchWithTimeout(
        url,
        {
          method: 'GET',
          // Do NOT follow redirects: a referral must not be chased (SSRF) and a
          // 3xx already tells us the object exists.
          redirect: 'manual',
          headers: {
            Accept: 'application/rdap+json, application/json',
            'User-Agent': 'brand-name-scout-domain-check/1.0 (keyless RDAP availability check)',
          },
        },
        opts.timeoutMs,
      );
    } catch (err) {
      return { domain, status: STATUS.UNKNOWN, note: `network: ${describeErr(err)}`, http: null };
    }

    const code = res.status;
    // We only ever read the status line, never the RDAP body. Release the body so the
    // underlying socket returns to the pool instead of being pinned by an undrained
    // stream (matters under concurrency, before process exit tears everything down).
    // Fire-and-forget; optional chaining tolerates a null body (e.g. 204/304).
    void res.body?.cancel()?.catch(() => {});

    if (code === 404) return { domain, status: STATUS.AVAILABLE, note: 'not registered (RDAP 404)', http: 404 };
    if (code === 200) return { domain, status: STATUS.REGISTERED, note: 'registration record found', http: 200 };
    if (code >= 300 && code < 400) {
      return { domain, status: STATUS.REGISTERED, note: `exists (registry referral ${code})`, http: code };
    }
    if (code === 429) {
      if (attempt < maxAttempts) {
        const wait = retryAfterMs(res) ?? 1500 * attempt;
        await sleep(Math.min(wait, 8000));
        continue; // retry
      }
      return { domain, status: STATUS.UNKNOWN, note: 'rate limited (HTTP 429)', http: 429 };
    }
    if (code === 400) return { domain, status: STATUS.UNKNOWN, note: 'registry rejected query (HTTP 400)', http: 400 };
    if (code === 403) return { domain, status: STATUS.UNKNOWN, note: 'access denied (HTTP 403)', http: 403 };
    return { domain, status: STATUS.UNKNOWN, note: `unexpected HTTP ${code}`, http: code };
  }

  return { domain, status: STATUS.UNKNOWN, note: 'exhausted attempts', http: null };
}

/**
 * Parse a Retry-After header (seconds or HTTP-date) into ms, if present.
 * @param {Response} res
 * @returns {number|null}
 */
function retryAfterMs(res) {
  const h = res.headers.get('retry-after');
  if (!h) return null;
  const secs = Number(h);
  if (Number.isFinite(secs)) return secs * 1000;
  const when = Date.parse(h);
  if (Number.isFinite(when)) return Math.max(0, when - Date.now());
  return null;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Short, safe description of a thrown error (no stack, no secrets). */
function describeErr(err) {
  if (err && err.name === 'AbortError') return 'timeout';
  if (err && typeof err.message === 'string') return err.message.slice(0, 120);
  return 'error';
}

// ---------------------------------------------------------------------------
// Concurrency-capped task pool
// ---------------------------------------------------------------------------

/**
 * Run async tasks with a bounded number in flight. Preserves input order in the
 * returned results array.
 * @template T
 * @param {Array<() => Promise<T>>} tasks
 * @param {number} limit
 * @returns {Promise<T[]>}
 */
async function runPool(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;
  const worker = async () => {
    while (true) {
      const idx = next++;
      if (idx >= tasks.length) return;
      results[idx] = await tasks[idx]();
    }
  };
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------

/**
 * Render results as a clean fixed-width table (no color, no deps).
 * @param {Array<{domain:string,status:string,note:string}>} rows
 */
function formatTable(rows) {
  const headers = ['DOMAIN', 'STATUS', 'NOTE'];
  const cols = [
    Math.max(headers[0].length, ...rows.map((r) => r.domain.length)),
    Math.max(headers[1].length, ...rows.map((r) => r.status.length)),
    Math.max(headers[2].length, ...rows.map((r) => r.note.length)),
  ];
  const pad = (s, n) => s + ' '.repeat(Math.max(0, n - s.length));
  const line = (a, b, c) => `${pad(a, cols[0])}  ${pad(b, cols[1])}  ${pad(c, cols[2])}`;
  const sep = `${'-'.repeat(cols[0])}  ${'-'.repeat(cols[1])}  ${'-'.repeat(cols[2])}`;
  const out = [line(headers[0], headers[1], headers[2]), sep];
  for (const r of rows) out.push(line(r.domain, r.status, r.note));
  return out.join('\n');
}

function printHelp() {
  process.stdout.write(
    [
      'domain-check.mjs - keyless RDAP domain availability screener',
      '',
      'USAGE',
      '  node domain-check.mjs <label> [<label> ...] [--tlds com,io,ai] [options]',
      '',
      'ARGUMENTS',
      '  <label>            bare candidate label(s), e.g. mynewbrand  (no dots)',
      '',
      'OPTIONS',
      '  --tlds a,b,c       comma-separated TLDs, no spaces (default: com,co,io,ai,net,app)',
      '                     same characters as a label: a-z, 0-9, hyphen',
      '  --json             emit JSON { caveat, results } to stdout (caveat also on stderr)',
      '  --timeout <ms>     per-request timeout (default 10000, max 60000)',
      '  --concurrency <n>  max simultaneous requests (default 5, max 20)',
      '  -h, --help         show this help',
      '',
      'EXAMPLES',
      '  node domain-check.mjs mynewbrand otheridea --tlds com,io',
      '  node domain-check.mjs mynewbrand --json',
      '',
      'WHAT IT PROVES: whether a domain is REGISTERED (RDAP), nothing more.',
      'It does NOT prove a name is buyable, priced normally, or free of trademark.',
      '',
    ].join('\n'),
  );
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  const args = parseArgs(process.argv.slice(2));

  // Exits below set process.exitCode and return, instead of calling
  // process.exit(), so output already written to a pipe is fully flushed.
  if (args.help || args.labels.length === 0) {
    printHelp();
    if (args.labels.length === 0 && !args.help) {
      process.stderr.write('\nerror: no candidate labels supplied.\n');
      process.exitCode = 2;
      return;
    }
    process.exitCode = 0;
    return;
  }

  // Validate labels up front; collect rejects so we can still report them.
  // A rejected value is never fetched and is shown only in its cleaned form.
  /** @type {Array<{label:string}>} */
  const goodLabels = [];
  const seen = new Set();
  /** @type {Array<{domain:string,status:string,note:string,http:null}>} */
  const rejected = [];
  for (const raw of args.labels) {
    const v = validateLabel(raw);
    if (v.ok) {
      if (!seen.has(v.label)) {
        seen.add(v.label);
        goodLabels.push({ label: v.label });
      }
    } else {
      rejected.push({ domain: v.shown, status: STATUS.UNKNOWN, note: `rejected: ${v.reason}`, http: null });
    }
  }

  // Load the bootstrap once (the single hardcoded fetch target).
  let bootstrap;
  try {
    bootstrap = await loadBootstrap(args.timeoutMs);
  } catch (err) {
    process.stderr.write(`error: ${describeErr(err)}\n`);
    process.exitCode = 1;
    return;
  }

  // Validate TLDs with the same rule as labels (checkDnsPart): raw characters
  // first, then lowercase. An invalid TLD is never looked up and is shown only in
  // its cleaned form, with the reason.
  /** @type {Array<{tld:string, ok:boolean, reason?:string}>} */
  const tlds = [];
  const seenTlds = new Set();
  for (const raw of args.tlds) {
    const v = validateTld(raw);
    const tld = v.ok ? v.tld : v.shown;
    if (!seenTlds.has(tld)) {
      seenTlds.add(tld);
      tlds.push(v.ok ? { tld, ok: true } : { tld, ok: false, reason: v.reason });
    }
  }

  // Build the task list. TLDs with no RDAP server become UNKNOWN without a fetch.
  /** @type {Array<() => Promise<{domain:string,status:string,note:string,http:number|null}>>} */
  const tasks = [];
  for (const { label } of goodLabels) {
    for (const { tld, ok, reason } of tlds) {
      if (!ok) {
        const domain = `${label}.${tld}`;
        tasks.push(async () => ({ domain, status: STATUS.UNKNOWN, note: `invalid TLD format - ${reason}`, http: null }));
        continue;
      }
      const base = bootstrap.get(tld);
      if (!base) {
        const domain = `${label}.${tld}`;
        tasks.push(async () => ({ domain, status: STATUS.UNKNOWN, note: 'no RDAP server for this TLD', http: null }));
        continue;
      }
      tasks.push(() => checkDomain(label, tld, base, { timeoutMs: args.timeoutMs, retries429: DEFAULTS.retries429 }));
    }
  }

  const results = await runPool(tasks, args.concurrency);
  const all = [...rejected, ...results];

  if (args.json) {
    // Pure JSON on stdout, but the buyability caveat is carried IN-BAND so a
    // programmatic consumer cannot read "AVAILABLE" without also seeing that
    // registered != buyable. Echoed to stderr too for humans watching the run.
    process.stdout.write(JSON.stringify({ caveat: CAVEAT_LINES, results: all }, null, 2) + '\n');
    process.stderr.write('\n' + CAVEAT_LINES.join('\n') + '\n');
  } else {
    process.stdout.write('\n' + formatTable(all) + '\n\n');
    process.stdout.write(CAVEAT_LINES.join('\n') + '\n');
  }

  // Exit 0 always on a completed run - UNKNOWN/REGISTERED are normal results,
  // not process failures. Hard failures (no bootstrap) already set a non-zero code.
  process.exitCode = 0;
}

main().catch((err) => {
  // Last-resort guard: never dump a stack; print a short line and fail cleanly.
  process.stderr.write(`fatal: ${describeErr(err)}\n`);
  process.exitCode = 1;
});
