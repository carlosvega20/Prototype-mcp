# Deployment Guide

This guide covers deploying the Pickleball MCP Server to various free hosting platforms.

## Platform Comparison

| Platform | Free Tier | Pros | Cons |
|----------|-----------|------|------|
| **Railway** | 500 hours/month | Easy setup, GitHub integration | Limited free hours |
| **Render** | 750 hours/month | Good free tier, auto-deploy | Spins down after inactivity |
| **Fly.io** | 3 VMs free | Good performance, global deployment | More complex setup |
| **Docker** | Self-hosted | Full control | Requires own infrastructure |

## Railway Deployment

Railway offers a simple deployment process with GitHub integration.

### Steps:

1. **Install Railway CLI**:
```bash
npm install -g @railway/cli
```

2. **Login to Railway**:
```bash
railway login
```

3. **Initialize Project**:
```bash
railway init
```

4. **Deploy**:
```bash
railway up
```

5. **View Logs**:
```bash
railway logs
```

### Configuration

The `railway.json` file is already configured:
- Build command: `npm install && npm run build`
- Start command: `npm start`
- Auto-restart on failure

### Environment Variables

Set via Railway dashboard or CLI:
```bash
railway variables set NODE_ENV=production
```

## Render Deployment

Render provides a generous free tier with automatic deployments from GitHub.

### Steps:

1. **Push to GitHub**:
```bash
git push origin main
```

2. **Create Web Service**:
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Render auto-detects `render.yaml`

3. **Configure** (or use render.yaml):
   - Name: `pickleball-mcp-server`
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Plan: `Free`

4. **Deploy**:
   - Click "Create Web Service"
   - Render will build and deploy automatically

### Auto-Deploy

Render automatically deploys on git push when connected to GitHub.

### Environment Variables

Set in Render dashboard under "Environment" tab.

## Fly.io Deployment

Fly.io offers global deployment with 3 free VMs.

### Steps:

1. **Install Fly CLI**:
```bash
# macOS/Linux
curl -L https://fly.io/install.sh | sh

# Windows (PowerShell)
iwr https://fly.io/install.ps1 -useb | iex
```

2. **Login**:
```bash
fly auth login
```

3. **Launch Application**:
```bash
fly launch
```

Follow the prompts:
- Choose app name (or use auto-generated)
- Select region (closest to users)
- Don't add PostgreSQL or Redis yet
- Deploy now? Yes

4. **Deploy Updates**:
```bash
fly deploy
```

5. **View Status**:
```bash
fly status
fly logs
```

### Configuration

The `fly.toml` file is pre-configured with:
- Primary region: San Jose (sjc)
- Internal port: 3000
- HTTP/HTTPS handlers
- Health checks

### Scaling

```bash
# View current scale
fly scale show

# Scale up (costs money)
fly scale count 2
```

## Docker Deployment

For self-hosting or custom cloud providers.

### Build Image

```bash
docker build -t pickleball-mcp-server .
```

### Run Container

```bash
docker run -d \
  --name pickleball-mcp \
  -p 3000:3000 \
  -e NODE_ENV=production \
  pickleball-mcp-server
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  mcp-server:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run with:
```bash
docker-compose up -d
```

### Push to Docker Hub

```bash
docker tag pickleball-mcp-server username/pickleball-mcp-server
docker push username/pickleball-mcp-server
```

## Environment Variables

All platforms support environment variables. Current variables:

- `NODE_ENV` - Set to `production` for production deployments
- `PORT` - Port number (default: 3000)

Future variables (when implementing real features):
- `DATABASE_URL` - PostgreSQL connection string
- `WEATHER_API_KEY` - Weather API key
- `MAPS_API_KEY` - Maps API key
- `SCRAPE_INTERVAL_HOURS` - Web scraping interval

## Health Checks

Add a health check endpoint for production deployments.

Update `src/index.ts` to add HTTP endpoint:

```typescript
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`Health check endpoint running on port ${PORT}`);
});
```

## Monitoring

### Railway
- Built-in metrics dashboard
- Real-time logs
- Auto-restart on crash

### Render
- Metrics in dashboard
- Log streaming
- Auto-deploy on push

### Fly.io
- `fly logs` for real-time logs
- `fly status` for health
- Built-in metrics

## Troubleshooting

### Build Fails

1. Check Node.js version (requires 18+)
2. Verify `package.json` dependencies
3. Check build logs for errors

### Server Won't Start

1. Check environment variables
2. Verify port configuration
3. Review startup logs

### Connection Issues

1. Verify firewall rules
2. Check port bindings
3. Test health endpoint

### Out of Memory

1. Reduce memory usage in code
2. Upgrade to paid tier
3. Optimize data structures

## Cost Optimization

### Free Tier Limits

- **Railway**: 500 hours/month (≈20 days)
- **Render**: Spins down after 15 min inactivity
- **Fly.io**: 3 shared VMs always on

### Recommendations

1. **Development**: Use Railway or Render
2. **Production (small)**: Fly.io (3 free VMs)
3. **Production (large)**: Upgrade to paid tier

### Staying Free

- Use Render for auto-sleep (good for demos)
- Use Fly.io for always-on small projects
- Combine multiple platforms for redundancy

## Next Steps

After deployment:

1. **Test endpoints**: Verify MCP tools work
2. **Monitor logs**: Check for errors
3. **Set up alerts**: Get notified of issues
4. **Plan database**: Prepare for real data
5. **Add features**: Implement web scraping, etc.

## Support

For platform-specific issues:
- Railway: https://railway.app/help
- Render: https://render.com/docs
- Fly.io: https://fly.io/docs
