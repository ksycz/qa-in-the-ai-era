import { describe, expect, test } from 'vitest';
import { createClaudeClient, githubIdentityToken } from './claude-client.ts';

const GITHUB = {
  ACTIONS_ID_TOKEN_REQUEST_URL: 'https://token.actions.example/id?api-version=2.0',
  ACTIONS_ID_TOKEN_REQUEST_TOKEN: 'gh-request-token',
};
const FEDERATION = {
  ANTHROPIC_FEDERATION_RULE_ID: 'fdrl_test',
  ANTHROPIC_ORGANIZATION_ID: '00000000-0000-0000-0000-000000000000',
  ANTHROPIC_SERVICE_ACCOUNT_ID: 'svac_test',
};

type Call = { url: string; init: RequestInit };

// Answers like GitHub's token endpoint, Anthropic's token exchange and the Messages API.
function fakeFetch() {
  const calls: Call[] = [];
  let jwt = 0;
  const impl = (async (input: string | URL | Request, init: RequestInit = {}) => {
    const url = input instanceof Request ? input.url : String(input);
    calls.push({ url, init });
    if (url.startsWith('https://token.actions.example/')) {
      jwt += 1;
      return Response.json({ value: `github-jwt-${jwt}` });
    }
    if (url.endsWith('/v1/oauth/token')) {
      return Response.json({ access_token: 'anthropic-access', expires_in: 600, token_type: 'Bearer' });
    }
    return Response.json({
      id: 'msg_1', type: 'message', role: 'assistant', model: 'm', stop_reason: 'end_turn', stop_sequence: null,
      content: [{ type: 'text', text: 'ok' }],
      usage: { input_tokens: 1, output_tokens: 1 },
    });
  }) as unknown as typeof fetch;
  return { impl, calls };
}

function header(init: RequestInit, name: string): string | null {
  return new Headers(init.headers).get(name);
}

describe('githubIdentityToken', () => {
  test('asks GitHub for a token meant for the Anthropic API', async () => {
    const { impl, calls } = fakeFetch();
    const token = await githubIdentityToken(GITHUB, impl)();
    expect(token).toBe('github-jwt-1');
    expect(calls[0].url).toBe(`${GITHUB.ACTIONS_ID_TOKEN_REQUEST_URL}&audience=https%3A%2F%2Fapi.anthropic.com`);
    expect(header(calls[0].init, 'authorization')).toBe('Bearer gh-request-token');
  });

  test('gets a fresh token on every call, because each one can be exchanged only once', async () => {
    const { impl } = fakeFetch();
    const provider = githubIdentityToken(GITHUB, impl);
    expect(await provider()).toBe('github-jwt-1');
    expect(await provider()).toBe('github-jwt-2');
  });

  test('fails with the status when GitHub refuses', async () => {
    const impl = (async () => new Response('no', { status: 403 })) as unknown as typeof fetch;
    await expect(githubIdentityToken(GITHUB, impl)()).rejects.toThrow('403');
  });
});

describe('createClaudeClient', () => {
  test('returns nothing without a key or the federation settings', () => {
    expect(createClaudeClient({})).toBeNull();
    expect(createClaudeClient({ ...GITHUB, ANTHROPIC_ORGANIZATION_ID: 'x' })).toBeNull();
    expect(createClaudeClient({ ...FEDERATION })).toBeNull(); // not inside a GitHub job with id-token: write
  });

  test('in GitHub Actions, exchanges the GitHub token and calls Claude with the short-lived token', async () => {
    const { impl, calls } = fakeFetch();
    const client = createClaudeClient({ ...GITHUB, ...FEDERATION }, impl);
    expect(client).not.toBeNull();
    await client!.messages.create({ model: 'm', max_tokens: 10, messages: [{ role: 'user', content: 'hi' }] });

    const exchange = calls.find((c) => c.url.endsWith('/v1/oauth/token'))!;
    expect(exchange.url).toBe('https://api.anthropic.com/v1/oauth/token');
    const body = String(exchange.init.body);
    expect(body).toContain('github-jwt-1');
    expect(body).toContain('fdrl_test');
    expect(body).toContain('svac_test');

    const message = calls.find((c) => c.url.endsWith('/v1/messages'))!;
    expect(header(message.init, 'authorization')).toBe('Bearer anthropic-access');
    expect(header(message.init, 'x-api-key')).toBeNull();
  });

  test('uses ANTHROPIC_API_KEY for local runs', async () => {
    const { impl, calls } = fakeFetch();
    const client = createClaudeClient({ ANTHROPIC_API_KEY: 'local-key' }, impl);
    await client!.messages.create({ model: 'm', max_tokens: 10, messages: [{ role: 'user', content: 'hi' }] });
    expect(calls).toHaveLength(1);
    expect(header(calls[0].init, 'authorization')).toBe('Bearer local-key'); // SDK 1.x sends keys as a Bearer token
  });
});
