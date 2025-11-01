# SportMonks AI Agent for Telex.im

A smart football/soccer assistant that provides live match scores and league standings using the SportMonks API, integrated with Telex.im via Mastra's A2A protocol.

## Features

✅ **Live Match Scores** - Get real-time scores from ongoing football matches  
✅ **League Standings** - View current table positions for major European leagues  
✅ **Scheduled Updates** - Automatic data refresh every 2 minutes (Clock System)  
✅ **Multiple Leagues** - Support for Premier League, La Liga, Bundesliga, Serie A, Ligue 1  
✅ **Cached Data** - Fast responses with local data caching  
✅ **A2A Protocol** - Full integration with Telex.im platform

## Tech Stack

- **Framework**: Mastra (required for TS/JS agents)
- **Language**: TypeScript/JavaScript
- **API**: SportMonks Football API
- **Protocol**: A2A (Agent-to-Agent)
- **Platform**: Telex.im

## Prerequisites

1. Node.js (v18 or higher)
2. SportMonks API key ([Get one here](https://www.sportmonks.com/))
3. Telex.im account and organization access

## Installation

### 1. Clone and Install Dependencies

```bash
# Create project directory
mkdir sportmonks-agent
cd sportmonks-agent

# Initialize project
npm init -y

# Install dependencies
npm install @mastra/core zod axios express dotenv
npm install -D typescript @types/node @types/express ts-node nodemon
```

### 2. Configure TypeScript

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "outDir": "./dist"
  },
  "include": ["src/**/*"]
}
```

### 3. Environment Variables

Create `.env` file:

```env
SPORTMONKS_API_KEY=your_api_key_here
PORT=3000
NODE_ENV=development
```

### 4. Package.json Scripts

Add to `package.json`:

```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon --exec ts-node src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

## Project Structure

```
sportmonks-agent/
├── src/
│   ├── index.ts           # Main agent file
│   ├── tools/             # Mastra tools
│   └── config/            # Configuration
├── workflow.json          # Telex.im workflow config
├── .env                   # Environment variables
├── package.json
└── README.md
```

## Usage

### Start the Agent

```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

### Test Locally

```bash
# Health check
curl http://localhost:3000/health

# Test A2A endpoint
curl -X POST http://localhost:3000/a2a/agent/sportMonksAgent \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "Show me Premier League standings"
      }
    ]
  }'

# Get cached data
curl http://localhost:3000/cache
```

## Telex.im Integration

### 1. Get Telex Access

Run in Telex.im:
```
/telex-invite your-email@example.com
```

### 2. Deploy Your Agent

Deploy to a public URL (Railway, Render, Vercel, etc.)

Example Railway deployment:
```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### 3. Configure Workflow

1. Copy the `workflow.json` file
2. Update the URL to your deployment:
   ```json
   "url": "https://your-app.railway.app/a2a/agent/sportMonksAgent"
   ```
3. Import to Telex.im platform

### 4. View Agent Logs

Access logs at:
```
https://api.telex.im/agent-logs/{channel-id}.txt
```

Get your channel-id from the Telex.im URL bar.

## Example Interactions

**User**: "Show me Premier League standings"  
**Agent**: Returns current top 10 teams with points

**User**: "What matches are live right now?"  
**Agent**: Lists all ongoing matches with scores

**User**: "What leagues do you support?"  
**Agent**: Shows all available leagues

## Agent Capabilities

### Tools Available

1. **get-standings**
   - Fetches league table for specified competition
   - Shows team positions, points, and rankings

2. **get-live-scores**
   - Gets all currently playing matches
   - Shows real-time scores and match status

3. **get-leagues**
   - Lists all supported leagues
   - Provides league IDs for queries

### Supported Leagues

- 🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League (England)
- 🇪🇸 La Liga (Spain)
- 🇩🇪 Bundesliga (Germany)
- 🇮🇹 Serie A (Italy)
- 🇫🇷 Ligue 1 (France)

## Clock System

The agent implements a scheduled update system:

- **Interval**: Every 2 minutes
- **Updates**: Live scores and league standings
- **Cache**: Stores last update timestamp
- **Automatic**: No manual intervention needed

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check and status |
| `/a2a/agent/sportMonksAgent` | POST | Main A2A endpoint |
| `/cache` | GET | View cached data |

## Error Handling

The agent handles:
- ✅ API timeouts (10 second limit)
- ✅ Invalid requests (400 errors)
- ✅ API failures (graceful degradation)
- ✅ Missing data (informative messages)
- ✅ Network issues (retry logic)

## Troubleshooting

### "Failed to fetch data"
- Check your SportMonks API key
- Verify API key has sufficient credits
- Check network connectivity

### "Invalid request format"
- Ensure messages array is provided
- Check JSON formatting

### Agent not responding
- Verify deployment URL is accessible
- Check agent logs on Telex.im
- Ensure A2A endpoint is correct

## Development Tips

1. **Test tools individually** before full integration
2. **Monitor API rate limits** from SportMonks
3. **Use console.log** for debugging during development
4. **Cache aggressively** to reduce API calls
5. **Handle errors gracefully** for better UX

## Submission Checklist

- [ ] Working AI agent with Mastra
- [ ] Telex.im integration complete
- [ ] Public deployment URL
- [ ] workflow.json configured
- [ ] Documentation written
- [ ] Blog post published
- [ ] Tweet posted with @mastra tag
- [ ] Submission via `/submit` command

## Resources

- [Mastra Documentation](https://mastra.ai/docs)
- [SportMonks API Docs](https://docs.sportmonks.com/)
- [Telex.im Platform](https://telex.im)
- [A2A Protocol Spec](https://telex.im/docs/a2a)

## License

MIT

## Author

Wurldguy