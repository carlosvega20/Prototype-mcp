# Automated Deployment Setup Guide

This guide walks you through setting up fully automated CI/CD pipelines that deploy your Pickleball MCP Server automatically when PRs are merged.

## Overview

The project includes GitHub Actions workflows for:
- **Continuous Integration (CI)** - Automatically builds and tests on every PR
- **Continuous Deployment (CD)** - Automatically deploys to your chosen platform when merged to main

## Supported Platforms

All workflows are optional and controlled by repository variables:
- Railway (deploy-railway.yml)
- Render (deploy-render.yml)
- Fly.io (deploy-fly.yml)

You can enable one, multiple, or all platforms simultaneously.

## Quick Start

### 1. Choose Your Platform(s)

Pick one or more free platforms for deployment:

| Platform | Setup Complexity | Free Tier | Auto-Deploy |
|----------|-----------------|-----------|-------------|
| **Render** | Easy | 750 hrs/month | ✅ Via webhook |
| **Railway** | Medium | 500 hrs/month | ✅ Via GitHub Action |
| **Fly.io** | Medium | 3 VMs always-on | ✅ Via GitHub Action |

### 2. Follow Platform Setup Below

Jump to the section for your chosen platform(s):
- [Render Setup](#render-setup-easiest)
- [Railway Setup](#railway-setup)
- [Fly.io Setup](#flyio-setup)

---

## Render Setup (Easiest)

Render offers the simplest automated deployment with native GitHub integration.

### Step 1: Create Render Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **New +** → **Web Service**
3. Connect your GitHub account
4. Select the `Prototype-mcp` repository
5. Configure the service:
   - **Name**: `pickleball-mcp-server`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: `Free`
6. Click **Create Web Service**

### Step 2: Get Deploy Hook URL

1. In your Render service dashboard, go to **Settings**
2. Scroll to **Deploy Hook**
3. Click **Create Deploy Hook**
4. Copy the webhook URL (looks like: `https://api.render.com/deploy/srv-xxxxx?key=yyyyy`)

### Step 3: Configure GitHub Secrets

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Add secret:
   - Name: `RENDER_DEPLOY_HOOK_URL`
   - Value: (paste the webhook URL from Step 2)
5. Click **Add secret**

### Step 4: Enable Render Deployment

1. Still in **Settings** → **Secrets and variables** → **Actions**
2. Click the **Variables** tab
3. Click **New repository variable**
4. Add variable:
   - Name: `RENDER_ENABLED`
   - Value: `true`
5. Click **Add variable**

### Done! 🎉

Now, every time you merge a PR to main:
1. GitHub Actions will build your project
2. Trigger a deployment to Render
3. Render will rebuild and deploy automatically

**Render also auto-deploys** on every push to main without needing the GitHub Action, so you have redundant deployment triggers.

---

## Railway Setup

Railway requires an API token for deployment.

### Step 1: Create Railway Project

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login and create project:
```bash
railway login
railway init
```

3. Note your project and service names

### Step 2: Get Railway Token

1. Go to [Railway Dashboard](https://railway.app/account/tokens)
2. Click **Create Token**
3. Give it a name: `GitHub Actions Deploy`
4. Copy the token (starts with `railway_...`)

### Step 3: Link Service to GitHub

1. In Railway dashboard, open your project
2. Go to service settings
3. Connect to your GitHub repository
4. Select the repository and branch

### Step 4: Configure GitHub Secrets

1. Go to GitHub repository **Settings** → **Secrets and variables** → **Actions**
2. Add secret:
   - Name: `RAILWAY_TOKEN`
   - Value: (paste token from Step 2)

### Step 5: Enable Railway Deployment

1. In **Variables** tab, add:
   - Name: `RAILWAY_ENABLED`
   - Value: `true`

2. (Optional) Add custom service name:
   - Name: `RAILWAY_SERVICE_NAME`
   - Value: `your-service-name`

### Done! 🎉

Railway will now auto-deploy on merge to main.

---

## Fly.io Setup

Fly.io provides always-on free VMs.

### Step 1: Install Fly CLI

**macOS/Linux:**
```bash
curl -L https://fly.io/install.sh | sh
```

**Windows (PowerShell):**
```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

### Step 2: Create Fly.io App

```bash
fly auth login
fly launch --no-deploy
```

Answer the prompts:
- App name: `pickleball-mcp-server` (or auto-generate)
- Region: Choose closest to your users
- Don't add PostgreSQL or Redis yet

This creates the app without deploying.

### Step 3: Get Fly API Token

```bash
fly auth token
```

Copy the token that's displayed.

### Step 4: Configure GitHub Secrets

1. Go to GitHub repository **Settings** → **Secrets and variables** → **Actions**
2. Add secret:
   - Name: `FLY_API_TOKEN`
   - Value: (paste token from Step 3)

### Step 5: Enable Fly.io Deployment

1. In **Variables** tab, add:
   - Name: `FLY_ENABLED`
   - Value: `true`

### Done! 🎉

Fly.io will now auto-deploy on merge to main.

---

## How It Works

### On Pull Request

When you create a PR, the **CI workflow** runs:
1. Checks out code
2. Tests with Node.js 18 and 20
3. Installs dependencies
4. Builds TypeScript
5. Verifies build artifacts

This ensures your code builds successfully before merging.

### On Merge to Main

When PR is merged to main, **CD workflows** run:
1. Builds the project
2. Deploys to enabled platforms
3. Reports deployment status

Only platforms with `*_ENABLED=true` will deploy.

## Workflow Files

All workflows are in `.github/workflows/`:

```
.github/workflows/
├── ci.yml                 # Runs on all PRs
├── deploy-railway.yml     # Deploy to Railway
├── deploy-render.yml      # Deploy to Render
└── deploy-fly.yml         # Deploy to Fly.io
```

## Managing Multiple Deployments

You can enable multiple platforms simultaneously:

### Production + Staging Setup

1. **Production**: Render (auto-deploy on main)
2. **Staging**: Railway (for testing)

Set both `RENDER_ENABLED=true` and `RAILWAY_ENABLED=true`.

### Geographic Redundancy

Deploy to multiple regions:
- **US West**: Fly.io (San Jose)
- **US East**: Railway
- **Backup**: Render

All will stay in sync automatically.

## Monitoring Deployments

### Check Workflow Status

1. Go to your GitHub repository
2. Click **Actions** tab
3. View workflow runs and logs

### Platform-Specific Monitoring

**Render:**
- Dashboard: https://dashboard.render.com/
- Real-time logs in service dashboard

**Railway:**
- Dashboard: https://railway.app/
- `railway logs` from CLI

**Fly.io:**
- Dashboard: https://fly.io/dashboard
- `fly logs` from CLI

## Troubleshooting

### Deployment Fails

1. Check GitHub Actions logs for errors
2. Verify secrets are correctly set
3. Ensure platform account is active
4. Check platform-specific logs

### Build Succeeds but Deploy Fails

**Common issues:**
- Invalid API token/webhook URL
- Platform service not created
- Insufficient permissions
- Rate limits or quota exceeded

**Solutions:**
1. Regenerate tokens/webhooks
2. Verify platform configuration
3. Check platform status pages

### Deployment Disabled

If you see "deployment skipped" messages:
1. Verify `*_ENABLED` variable is set to `true` (not `True` or `1`)
2. Check the variable is set in **Variables** (not Secrets)
3. Ensure workflow has permission to read variables

## Manual Deployment

You can trigger deployments manually:

1. Go to **Actions** tab
2. Select a deployment workflow
3. Click **Run workflow**
4. Choose branch and click **Run workflow**

This deploys without merging to main.

## Disabling Auto-Deploy

To temporarily disable auto-deployment:

1. Go to **Settings** → **Secrets and variables** → **Actions** → **Variables**
2. Set `*_ENABLED` to `false` (or delete the variable)

The workflow will still run but skip deployment.

## Security Best Practices

### Secrets Management

- ✅ Use GitHub Secrets for API tokens
- ✅ Use GitHub Variables for non-sensitive config
- ✅ Never commit secrets to repository
- ✅ Rotate tokens periodically

### Token Scoping

- **Render**: Deploy hook URLs are service-specific
- **Railway**: Tokens have project-level access
- **Fly.io**: Tokens have full account access

Use the minimum required permissions.

## Cost Monitoring

Even with free tiers, monitor usage:

### Render
- 750 hours/month free
- Service sleeps after 15 min inactivity
- Wakes up automatically on request

### Railway
- 500 hours/month free
- $5 credit per month
- Monitor in dashboard

### Fly.io
- 3 shared-cpu VMs free
- 160GB transfer/month
- Always-on (no sleep)

## Next Steps

After setup:
1. **Test**: Create a test PR and merge it
2. **Monitor**: Watch Actions tab for deployment
3. **Verify**: Check deployed service is working
4. **Configure**: Add environment variables in platform dashboard
5. **Scale**: Upgrade to paid plans as needed

## FAQ

**Q: Can I deploy to multiple platforms?**
A: Yes! Enable all three if desired.

**Q: Which platform should I choose?**
A: Render is easiest for beginners. Fly.io is best for always-on services.

**Q: Do I need all workflows?**
A: No. Enable only the platforms you use.

**Q: Can I deploy to staging first?**
A: Yes. Modify workflows to deploy to staging on feature branches.

**Q: What about environment variables?**
A: Set them in each platform's dashboard, not in GitHub Actions.

**Q: How do I roll back a deployment?**
A: Use platform-specific rollback features or redeploy a previous commit.

## Support

- **GitHub Actions**: Check [Actions documentation](https://docs.github.com/en/actions)
- **Railway**: https://docs.railway.app/
- **Render**: https://render.com/docs
- **Fly.io**: https://fly.io/docs

For issues with this setup, open an issue on GitHub.
