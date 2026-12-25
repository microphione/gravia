// Plan item 2.94 (T-101, docs/designs/t101-live-map-same-repo.md, "D2-A: how it works" step 3): the check jobs (check-body, check-parts) of
// .github/workflows/live-save.yml. Publish copies this file as live-check/run.mjs next to the check bundle check.mjs
// (apps/client/src/live/live-check-entry.ts) and build.json, so a save is judged by the rules of the published build.
// It writes only two job outputs: `verdict` (a fixed word) and `sha` (64 hex). Node built-ins only.
// A save of format 2 holds only the files that changed: the others are read from live/ of the page (T-250, card A), the optional ones too (T-507). Every save
// is also held against that copy: a sent file must replace the opened one, and no id a saved character holds may go (plan item 1.28).
// A split save (T-301, docs/designs/t301-split-save.md) is judged once, in the run of its last part (a comment): the
// owner's part comments are read with the job token (GH_TOKEN, Issues read only), the one call this script makes.
import { appendFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';

// A compression bomb stops here, long before the memory of the runner (the live files are about 0.25 MB).
const UNZIPPED_MAX = 4 * 1024 * 1024;
const NO_SHA = '0'.repeat(64);
const CALL_MS = 15_000;
// The comments that count as parts: the owner's, beginning like a save body. Any other comment is left out.
const PART_PREFIX = 'gravia-live-save ';

const check = await import(new URL('./check.mjs', import.meta.url).href);
const build = JSON.parse(readFileSync(new URL('./build.json', import.meta.url), 'utf8')).build;
if (typeof build !== 'string' || build === '') throw new Error('build.json names no build');

// run.mjs sits in live-check/ of the page, beside live/.
const readCopy = (path) => {
  try {
    return readFileSync(new URL(`../live/${path}`, import.meta.url), 'utf8');
  } catch {
    return undefined;
  }
};

const gunzip = (bytes) => Promise.resolve(gunzipSync(bytes, { maxOutputLength: UNZIPPED_MAX }));

/** The bodies of a split save as GitHub lists them: the issue body, then the owner's part comments. A failed read fails the job. */
async function listParts(event, fetchFn, token) {
  const repo = event.repository.full_name;
  const number = event.issue.number;
  if (typeof repo !== 'string' || !/^[\w.-]+\/[\w.-]+$/.test(repo) || !Number.isInteger(number)) throw new Error('the event names no issue');
  // A token with another character would make fetch throw an error that prints the header, token included.
  if (typeof token !== 'string' || !/^[A-Za-z0-9._~+/=-]+$/.test(token)) throw new Error('no job token to read the parts');
  const res = await fetchFn(`https://api.github.com/repos/${repo}/issues/${number}/comments?per_page=100`, {
    headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'gravia-live-check' },
    signal: AbortSignal.timeout(CALL_MS),
  });
  if (res.status !== 200) throw new Error(`the parts could not be read: ${res.status}`);
  const comments = await res.json();
  if (!Array.isArray(comments)) throw new Error('the comment list cannot be read');
  const parts = comments.filter((c) => c?.user?.id === event.repository.owner.id && typeof c.body === 'string' && c.body.startsWith(PART_PREFIX));
  return [event.issue.body ?? '', ...parts.map((c) => c.body)];
}

/** The verdict on one run's event. A split save is judged in the run of its last part only; its other runs are `ignored`. */
export async function judge(event, now, { fetchFn = fetch, token = process.env.GH_TOKEN } = {}) {
  const issue = event.issue;
  if (issue.user.id !== event.repository.owner.id || !issue.title.startsWith(check.LIVE_TITLE_PREFIX)) {
    return { verdict: 'ignored', reason: 'not a live save of the owner' };
  }
  const body = issue.body ?? '';
  let decoded;
  let sha;
  if (event.comment === undefined) {
    if (check.livePartOf(body) !== null) return { verdict: 'ignored', reason: 'the first part of a split save; its last part starts the check' };
    decoded = await check.decodeLivePayload(body, gunzip);
    if (!decoded.ok) return decoded;
    sha = check.splitLiveBody(body).sha256;
  } else {
    const comment = event.comment;
    const part = comment.user?.id === event.repository.owner.id ? check.livePartOf(comment.body ?? '') : null;
    if (part === null || part.index !== part.total) return { verdict: 'ignored', reason: 'a comment that is not the last part of a save' };
    decoded = await check.decodeLiveParts(await listParts(event, fetchFn, token), gunzip);
    if (!decoded.ok) return decoded;
    sha = decoded.sha256;
  }
  const age = check.checkLivePayloadAge(issue.created_at, now);
  if (!age.ok) return age;
  if (decoded.payload.build !== build) {
    return { verdict: 'oldbuild', reason: `the save names build ${decoded.payload.build}, the page is build ${build}` };
  }
  const copy = {};
  for (const path of [...check.LIVE_FILES, ...check.OPTIONAL_LIVE_FILES]) copy[path] = readCopy(path);
  const complete = await check.completeLivePayload(decoded.payload, copy);
  if (!complete.ok) return complete;
  const content = check.checkLivePayload(complete, check.known);
  if (!content.ok) return content;
  const kept = await check.checkAgainstCopy(decoded.payload, complete.files, copy);
  if (!kept.ok) return kept;
  return { verdict: 'ok', reason: 'the save may be written', sha };
}

if (process.argv[1] && resolve(process.argv[1]).toLowerCase() === resolve(fileURLToPath(import.meta.url)).toLowerCase()) {
  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const result = await judge(event, new Date());
  const sha = result.verdict === 'ok' ? result.sha : NO_SHA;
  // The reason may quote the map's own text: one line, no control characters, never at the start of a line (where the
  // runner would read it as a workflow command).
  const reason = String(result.reason).replace(/[\p{C}\p{Zl}\p{Zp}]/gu, '?').slice(0, 500);
  console.log(`live-check verdict ${result.verdict} sha ${sha}: ${reason}`);
  appendFileSync(process.env.GITHUB_OUTPUT, `verdict=${result.verdict}\nsha=${sha}\n`);
}
