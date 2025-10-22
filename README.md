# Pickleball MCP Server

A Model Context Protocol (MCP) server for accessing pickleball game information, field details, and player data. This server provides AI assistants with tools and resources to help users find pickleball games, courts, and players.

## Features

### Current (v1.0.0 - Mock Data)
- Search for pickleball fields/courts by location
- Find available games by date, skill level, and field
- Get detailed information about fields and games
- Find players by skill level
- Access complete datasets via MCP resources

### Future Enhancements
- Real-time data from multiple sources
- Web scraping for public court information
- Database integration for persistent storage
- User registration and game booking
- Weather integration
- Court availability tracking
- Player ratings and match history

## Available Tools

The server provides the following MCP tools:

1. **search_fields** - Search for pickleball fields/courts
   - Filter by city, state, indoor/outdoor
   - Returns field details, amenities, ratings

2. **search_games** - Find available pickleball games
   - Filter by date, skill level, field, status
   - Shows current player count and availability

3. **get_field_details** - Get detailed information about a specific field
   - Includes surface type, amenities, ratings
   - Shows number of courts and lighting

4. **get_game_details** - Get detailed information about a specific game
   - Includes time, duration, format
   - Shows field information and availability

5. **find_players** - Find players to connect with
   - Filter by skill level and name
   - View player ratings and game history

## Available Resources

- `pickleball://fields` - Complete list of all fields
- `pickleball://games` - Complete list of all games
- `pickleball://players` - Complete list of all players

## Installation

### Prerequisites
- Node.js 18.0.0 or higher
- npm or yarn

### Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd Prototype-mcp
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## Using with Claude Desktop

To use this MCP server with Claude Desktop, add it to your Claude configuration:

### macOS
Edit `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "pickleball": {
      "command": "node",
      "args": ["/absolute/path/to/Prototype-mcp/dist/index.js"]
    }
  }
}
```

### Windows
Edit `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "pickleball": {
      "command": "node",
      "args": ["C:\\absolute\\path\\to\\Prototype-mcp\\dist\\index.js"]
    }
  }
}
```

After editing the config, restart Claude Desktop.

## Deployment

### Automated Deployment (Recommended) 🚀

The project includes **fully automated CI/CD pipelines** that deploy automatically when you merge PRs to main:

- **CI Pipeline** - Automatically builds and tests every PR
- **CD Pipeline** - Automatically deploys to your chosen platform(s) on merge

**Supported platforms:**
- Railway (500 hours/month free)
- Render (750 hours/month free)
- Fly.io (3 VMs always-on free)

**Quick Setup:**
1. Choose a platform (Render is easiest)
2. Follow the setup guide in [AUTOMATION.md](AUTOMATION.md)
3. Merge a PR - your app deploys automatically!

For detailed setup instructions, see **[AUTOMATION.md](AUTOMATION.md)**.

### Manual Deployment

You can also deploy manually to various free platforms:

#### Railway

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Deploy:
```bash
railway login
railway init
railway up
```

Configuration is already set up in `railway.json`.

#### Render

1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Render will automatically detect `render.yaml`
4. Click "Create Web Service"

#### Fly.io

1. Install Fly CLI:
```bash
curl -L https://fly.io/install.sh | sh
```

2. Deploy:
```bash
fly launch
fly deploy
```

Configuration is in `fly.toml`.

#### Docker

Build and run with Docker:

```bash
docker build -t pickleball-mcp-server .
docker run -p 3000:3000 pickleball-mcp-server
```

For more deployment details, see **[DEPLOYMENT.md](DEPLOYMENT.md)**.

## Development

### Project Structure

```
Prototype-mcp/
├── .github/
│   └── workflows/         # GitHub Actions CI/CD workflows
│       ├── ci.yml         # Continuous Integration
│       ├── deploy-railway.yml
│       ├── deploy-render.yml
│       └── deploy-fly.yml
├── src/
│   ├── index.ts           # Main MCP server implementation
│   └── data/
│       └── mockData.ts    # Mock data for fields, games, players
├── dist/                  # Compiled JavaScript (generated)
├── Dockerfile             # Docker configuration
├── railway.json           # Railway deployment config
├── render.yaml            # Render deployment config
├── fly.toml              # Fly.io deployment config
├── package.json          # Node.js dependencies
├── tsconfig.json         # TypeScript configuration
├── AUTOMATION.md         # Automated deployment guide
├── DEPLOYMENT.md         # Manual deployment guide
└── README.md             # This file
```

### Available Scripts

- `npm run dev` - Run in development mode with auto-reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm run watch` - Watch mode for development

### Mock Data

Currently, the server uses mock data defined in `src/data/mockData.ts`:
- 3 pickleball fields in San Francisco
- 4 sample games with various skill levels
- 4 sample players

This data is used to demonstrate the MCP server capabilities and will be replaced with real data sources in future versions.

## Future Roadmap

### Phase 2: Database Integration
- PostgreSQL database for persistent storage
- API for data management
- User authentication

### Phase 3: Data Collection
- Web scraping for public court information
- Integration with pickleball facility websites
- Court reservation systems integration

### Phase 4: Advanced Features
- Real-time availability tracking
- Weather integration for outdoor courts
- Player matching algorithm
- Game notifications
- Rating system

### Phase 5: Mobile & Web
- REST API for mobile apps
- Web interface for game management
- Mobile notifications

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

## Example Usage

Once configured with Claude Desktop, you can ask:

- "Find pickleball courts near San Francisco"
- "Are there any intermediate-level games available tomorrow?"
- "Show me details about the Downtown Recreation Center"
- "Find advanced players I can play with"
- "What games are available this weekend?"

The MCP server will provide structured data that Claude can use to help answer your questions about pickleball games and facilities.
