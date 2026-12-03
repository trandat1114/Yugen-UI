import { DOCS_URL } from "../lib/constants.js";
import { CliError } from "../lib/errors.js";

type Fetch = typeof fetch;

export interface DocsOptions {
  name: string;
  json?: boolean;
  /** Docs site to read from (tests); default the main site. */
  docsUrl?: string;
  fetch?: Fetch;
}

export interface DocsEntry {
  name: string;
  slug: string;
  url: string;
  lead: string;
}

const TIMEOUT_MS = 15_000;
const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Component lines of llms.txt: `- [Name](…/components/<slug>.md): lead`. */
export function parseLlms(text: string): DocsEntry[] {
  return [...text.matchAll(/^- \[([^\]]+)\]\((\S+?\/components\/([a-z0-9-]+)\.md)\): (.*)$/gm)].map(([, name, url, slug, lead]) => ({ name, url, slug, lead }));
}

/** `data-grid`, `DataGrid` and `datagrid` all find the DataGrid page. */
export function findEntry(entries: DocsEntry[], query: string) {
  const q = key(query);
  return entries.find((entry) => entry.slug === q || key(entry.name) === q) ?? null;
}

async function getText(url: string, fetchImpl: Fetch) {
  let response: Response;
  try {
    response = await fetchImpl(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (error) {
    throw new CliError(`Could not reach ${url}.`, error instanceof Error ? error.message : undefined);
  }
  if (!response.ok) throw new CliError(`Could not read ${url} (HTTP ${response.status}).`);
  return response.text();
}

/**
 * `yugen docs <component>` (#497): the Markdown reference of one component from the docs site (llms.txt), for agents.
 * Reads only the docs origin; writes nothing.
 */
export async function docs(opts: DocsOptions) {
  const site = (opts.docsUrl ?? DOCS_URL).replace(/\/?$/, "/");
  const fetchImpl = opts.fetch ?? fetch;
  const llms = await getText(`${site}llms.txt`, fetchImpl).catch((error: unknown) => {
    if (error instanceof CliError && /HTTP 404/.test(error.message)) {
      throw new CliError(`${site} has no llms.txt yet.`, `Open ${site}components instead.`);
    }
    throw error;
  });
  const entries = parseLlms(llms);
  const entry = findEntry(entries, opts.name);
  if (!entry) {
    const q = key(opts.name);
    const close = entries.filter((e) => key(e.name).includes(q) || e.slug.includes(q)).map((e) => e.name);
    throw new CliError(`No component named "${opts.name}".`, close.length ? `Did you mean: ${close.slice(0, 8).join(", ")}?` : `The list: ${site}llms.txt`);
  }
  if (new URL(entry.url).origin !== new URL(site).origin) throw new CliError(`llms.txt points outside the docs site: ${entry.url}`);
  const markdown = await getText(entry.url, fetchImpl);
  if (opts.json) console.log(JSON.stringify({ ...entry, markdown }, null, 2));
  else console.log(markdown.trimEnd());
  return { ...entry, markdown };
}
