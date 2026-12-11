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

That's all. After the next merge to `main`, once `ci` passes there, the site deploys to `https://qa-in-the-ai-era.pages.dev`. The first deploy also creates the Pages project.

## 4. After the first deploy

### 4.1 Protect `main`

1. Repository → **Settings** → **Rules** → **Rulesets** → **New ruleset** → **New branch ruleset**.
2. Name `main`, Enforcement status **Active**, Target branches → **Add target** → **Include default branch**.
3. Tick **Require a pull request before merging** and **Require status checks to pass** → **Add checks** → `ci`.
4. **Create**.

### 4.2 Analytics (optional, cookie-free)

1. Cloudflare dashboard → **Analytics & Logs** → **Web Analytics** → **Add a site**.
2. Enter `qa-in-the-ai-era.pages.dev`, choose the JS snippet option and copy only the `token` value from the snippet.
3. GitHub → **Settings** → **Secrets and variables** → **Actions** → tab **Variables** → **New repository variable**: name `PUBLIC_CF_ANALYTICS_TOKEN`, value the token.

### 4.3 Later: news pipeline keys

Plan 2 (news) needs three more secrets: an Exa API key, an Anthropic API key and a fine-grained GitHub token. The steps come with that plan.
