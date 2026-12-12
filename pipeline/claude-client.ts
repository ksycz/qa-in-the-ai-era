// The Claude client for the news pipeline.
// In GitHub Actions it uses workload identity federation: GitHub proves the run is this repo's
// news workflow on main, and Anthropic answers with a token that expires within minutes.
// No Anthropic key is stored anywhere. Locally, ANTHROPIC_API_KEY still works.
import Anthropic from '@anthropic-ai/sdk';
import { oidcFederationProvider } from '@anthropic-ai/sdk/lib/credentials/oidc-federation';

const API = 'https://api.anthropic.com';

type Env = Record<string, string | undefined>;

/**
 * Asks GitHub for a fresh identity token meant for the Anthropic API.
 * A fresh one each time: Anthropic accepts each token once, and GitHub's expire after about 5 minutes.
 */
export function githubIdentityToken(env: Env, fetchImpl: typeof fetch = fetch): () => Promise<string> {
  return async () => {
    const url = `${env.ACTIONS_ID_TOKEN_REQUEST_URL}&audience=${encodeURIComponent(API)}`;
    const res = await fetchImpl(url, { headers: { Authorization: `Bearer ${env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } });
    if (!res.ok) throw new Error(`GitHub identity token: HTTP ${res.status}`);
    const { value } = (await res.json()) as { value?: unknown };
    if (typeof value !== 'string' || !value) throw new Error('GitHub identity token: no token in the answer');
    return value;
  };
}

/** Returns null when neither a key nor the federation settings are there. */
export function createClaudeClient(env: Env, fetchImpl: typeof fetch = fetch): Anthropic | null {
  if (env.ANTHROPIC_API_KEY) return new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, fetch: fetchImpl });
  const ruleId = env.ANTHROPIC_FEDERATION_RULE_ID;
  const organizationId = env.ANTHROPIC_ORGANIZATION_ID;
  if (!ruleId || !organizationId || !env.ACTIONS_ID_TOKEN_REQUEST_URL || !env.ACTIONS_ID_TOKEN_REQUEST_TOKEN) return null;
  return new Anthropic({
    fetch: fetchImpl,
    credentials: oidcFederationProvider({
      identityTokenProvider: githubIdentityToken(env, fetchImpl),
      federationRuleId: ruleId,
      organizationId,
      serviceAccountId: env.ANTHROPIC_SERVICE_ACCOUNT_ID || undefined,
      baseURL: API,
      fetch: fetchImpl,
    }),
  });
}
