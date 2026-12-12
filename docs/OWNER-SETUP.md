# Owner setup

Steps only the owner can do. Nobody else ever sees these keys: they go straight into GitHub.

## 1. GitHub repository ✅

`https://github.com/ksycz/qa-in-the-ai-era` exists.

## 2. Cloudflare (hosting, free) ✅

### 2.1 Create the account

1. Open <https://dash.cloudflare.com/sign-up>.
2. Sign up with your e-mail and a password, then confirm the e-mail Cloudflare sends you.
3. If Cloudflare asks what you want to do, skip it ("Skip" / "Go to dashboard"). You don't need a domain now.

### 2.2 Copy your Account ID

1. In the dashboard, click **Workers & Pages** in the left menu (under "Compute").
2. On the right side of the page you see **Account details** with **Account ID**. Click the copy icon next to it.
3. Paste it somewhere for a moment (for example a note). It is not a secret, but don't post it publicly.

Alternative: the long string in the browser address right after `dash.cloudflare.com/` is the same Account ID.

### 2.3 Create an API token

1. Click the **profile icon** in the top right → **My Profile**.
2. In the left menu click **API Tokens**.
3. Click **Create Token**.
4. Scroll down to **Create Custom Token** and click **Get started**.
5. Fill in:
   - **Token name:** `qa-site-deploy`
   - **Permissions:** pick `Account` → `Cloudflare Pages` → `Edit`. The middle list is searchable: type `Pages`. If you see `Zone` or `User` in the first list, switch it to `Account`, or the Pages permission won't be listed.
   - **Account Resources:** `Include` → your account
   - Leave everything else as it is.
6. Click **Continue to summary** → **Create Token**.
7. **Copy the token now.** Cloudflare shows it only once. If you lose it, delete it and create a new one.

Don't create a Pages project and don't use "Connect to Git". The deploy workflow creates the project itself.

## 3. Put the two values into GitHub ✅

1. Open <https://github.com/ksycz/qa-in-the-ai-era/settings/secrets/actions>
   (repository → **Settings** → **Secrets and variables** → **Actions**).
2. Click **New repository secret**:
   - Name: `CLOUDFLARE_API_TOKEN`
   - Secret: the token from 2.3
   - **Add secret**
3. Click **New repository secret** again:
   - Name: `CLOUDFLARE_ACCOUNT_ID`
   - Secret: the Account ID from 2.2
   - **Add secret**
4. Delete the note where you pasted them.

That's all. After the next merge to `main`, once `ci` passes there, the site deploys to `https://qa-in-the-ai-era.pages.dev`. The first deploy also creates the Pages project. Since December 2026 the site's main address is `https://testingwithai.dev` (see 4.4); the pages.dev address redirects there.

## 4. After the first deploy

### 4.1 Protect `main`

1. Repository → **Settings** → **Rules** → **Rulesets** → **New ruleset** → **New branch ruleset**.
2. Name `main`, Enforcement status **Active**, Target branches → **Add target** → **Include default branch**.
3. Tick **Require a pull request before merging** and **Require status checks to pass** → **Add checks** → `ci`.
4. **Create**.

### 4.2 Analytics (optional, cookie-free)

1. Cloudflare dashboard → **Analytics & Logs** → **Web Analytics** → **Add a site**.
2. Enter `testingwithai.dev`, choose the JS snippet option and copy only the `token` value from the snippet.
3. GitHub → **Settings** → **Secrets and variables** → **Actions** → tab **Variables** → **New repository variable**: name `PUBLIC_CF_ANALYTICS_TOKEN`, value the token.

### 4.3 News pipeline keys

The `news` workflow runs every day at 6:00 UTC. Until these secrets exist it skips itself (green, with a notice). Add each one under GitHub → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**. Paste each value straight into GitHub, never into a chat or a file.

**1. `EXA_API_KEY`** (the search)
1. Sign up at [dashboard.exa.ai](https://dashboard.exa.ai). The free plan gives $10 of credit each month, with no card needed.
2. **API Keys** → create a key named `qa-in-the-ai-era news`.
3. Save it in GitHub as `EXA_API_KEY`.

**2. Claude, without a key** (workload identity federation: scoring and summaries) ✅ set up
GitHub proves to Anthropic that the run is this repo's `news` workflow on `main`, and Anthropic answers with a token that expires within minutes. No Anthropic key is stored anywhere.
1. [Claude Console](https://platform.claude.com) → **Workload identity** → **Connect workload** → **GitHub Actions**.
2. Rule: repository `ksycz/qa-in-the-ai-era`, branch `main`, events **Any event** (the workflow runs on a schedule and by hand, never on push), owner ID `26904895` (the `ksycz` account; it stays the same after a rename), audience `https://api.anthropic.com`, workspace **Default**.
3. Service account: a new one, `qa-in-the-ai-era-news`, used for nothing else.
4. Save three repository **secrets** (secrets, not variables, because the repo is public and run logs are too):
   - `ANTHROPIC_FEDERATION_RULE_ID`: the rule ID (`fdrl_…`)
   - `ANTHROPIC_SERVICE_ACCOUNT_ID`: the service account ID (`svac_…`)
   - `ANTHROPIC_ORGANIZATION_ID`: from platform.claude.com/settings/organization
5. Set a monthly spend limit under **Settings** → **Limits**, for example $20.

If a run fails with `Authentication failed`, the reason is under **Workload identity** → authentication history.

**3. `NEWS_PAT`** (lets the workflow push the news branch and open the PR, so CI runs on it)
1. GitHub → your avatar → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Name `qa-in-the-ai-era news`, expiration 1 year.
3. **Repository access** → **Only select repositories** → `qa-in-the-ai-era`.
4. **Permissions** → **Repository permissions**: **Contents** → Read and write, **Pull requests** → Read and write.
5. **Generate token**, then save it in GitHub as `NEWS_PAT`.

**First run:** **Actions** → **news** → **Run workflow**. When it finds something, a PR "News: items to review" appears, with a comment giving each item's score and reason. Later runs add to the same PR.

**To review:** open each source, check the summary says what the page says, delete the files you don't want, edit what needs it, then merge. An item you delete doesn't come back, because every URL the pipeline has looked at is remembered on the `news-state` branch.

**Tuning:**
- The search queries are in `pipeline/queries.yaml`.
- Only reliable sources are accepted: official docs, websites, changelogs, release notes and newsletters, research papers, and established publications. Claude labels each item's source type, and items it labels `other` (aggregators, personal blogs with ads, content farms) are dropped. To block a site outright, add its domain to `pipeline/sources.yaml`; the run comment lists every dropped result and why.
- The model is `claude-sonnet-5-5`. To change it, add a repository **variable** (not a secret) named `NEWS_MODEL`.

**Expected cost:**
- Exa: about $0.20 a day (12 searches plus the page text), within the free $10 a month.
- Anthropic: about 1–2 cents per candidate, roughly $3–10 a month. One run makes at most 25 model calls, so it can't cost more than about $1.

**When something fails:** if a search or model call fails, the run still adds what it found, then ends red, and GitHub emails you. Items that failed are tried again the next day.

### 4.4 Own domain ✅

The domain `testingwithai.dev` is registered at Cloudflare Registrar, in the same account as the site. About $12 a year to renew; keep auto-renew on so it can't lapse.

How it was connected:
1. Cloudflare → **Workers & Pages** → `qa-in-the-ai-era` → **Custom domains** → **Set up a custom domain**.
2. Enter `testingwithai.dev` → **Continue** → **Activate domain**. Cloudflare adds the DNS record itself. Do the same for `www.testingwithai.dev`.
3. Wait until both show **Active** (the HTTPS certificate is ready).

Redirect from pages.dev, so search engines and links settle on one address:
1. Cloudflare account home → **Bulk Redirects** → **Create Bulk Redirect List** → **Add items** → **Add manually**.
2. Source URL `qa-in-the-ai-era.pages.dev`, target URL `https://testingwithai.dev`, status `301`. Under **Edit parameters**, tick **Preserve query string**, **Subpath matching** and **Preserve path suffix**. Leave **Include subdomains** off, so preview addresses like `abc123.qa-in-the-ai-era.pages.dev` keep working.
3. **Next** → **Create Bulk Redirect Rule** → pick the list → **Save and Deploy**.

Every page also names its `testingwithai.dev` address in a canonical link.

The site's own address is set in `astro.config.mjs` (`site`). Change it there if the domain ever changes.
