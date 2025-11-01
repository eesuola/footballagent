

const express = require('express');
const axios = require('axios');
const cron = require('node-cron');

class SportMonksAgent {
  constructor(apiKey, updateInterval = '*/1 * * * *') {
    this.apiKey = apiKey;
    this.updateInterval = updateInterval; // Default: every minute
    this.cache = {
      standings: null,
      liveScores: null,
      lastUpdate: null
    };
    this.leagues = {
      'premier-league': 271,
      'la-liga': 384,
      'bundesliga': 82,
      'serie-a': 384,
      'ligue-1': 301
    };
    this.selectedLeague = 271; // Default: Premier League
  }

  // Initialize the agent with clock system
  initialize() {
    console.log('🚀 SportMonks Agent initialized');
    
    // Initial fetch
    this.fetchData();
    
    // Setup scheduled updates (clock system)
    this.startScheduledUpdates();
  }

  // Clock system - scheduled updates at regular intervals
  startScheduledUpdates() {
    cron.schedule(this.updateInterval, async () => {
      console.log('⏰ Scheduled update triggered');
      await this.fetchData();
    });
    
    console.log(`⏱️  Clock system active: ${this.updateInterval}`);
  }

  // Fetch data from SportMonks API
  async fetchData() {
    try {
      console.log('📡 Fetching data from SportMonks...');
      
      // Fetch league standings
      const standingsResponse = await axios.get(
        `https://api.sportmonks.com/v3/football/standings/seasons/${this.selectedLeague}`,
        {
          params: { api_token: this.apiKey }
        }
      );
      
      // Fetch live scores
      const scoresResponse = await axios.get(
        `https://api.sportmonks.com/v3/football/livescores`,
        {
          params: { api_token: this.apiKey }
        }
      );
      
      // Update cache
      this.cache.standings = standingsResponse.data.data;
      this.cache.liveScores = scoresResponse.data.data;
      this.cache.lastUpdate = new Date().toISOString();
      
      console.log('✅ Data fetched and cached successfully');
      console.log(`   Standings: ${this.cache.standings?.length || 0} teams`);
      console.log(`   Live matches: ${this.cache.liveScores?.length || 0}`);
      
      return this.cache;
      
    } catch (error) {
      console.error('❌ Error fetching data:', error.message);
      throw error;
    }
  }

  // Get cached standings
  getStandings() {
    return {
      data: this.cache.standings,
      lastUpdate: this.cache.lastUpdate,
      league: this.selectedLeague
    };
  }

  // Get cached live scores
  getLiveScores() {
    return {
      data: this.cache.liveScores,
      lastUpdate: this.cache.lastUpdate,
      count: this.cache.liveScores?.length || 0
    };
  }

  // Get all cached data
  getCache() {
    return this.cache;
  }

  // Change league
  setLeague(leagueKey) {
    if (this.leagues[leagueKey]) {
      this.selectedLeague = this.leagues[leagueKey];
      console.log(`📊 League changed to: ${leagueKey}`);
      this.fetchData(); // Fetch new league data immediately
    }
  }

  // Update interval (e.g., '*/2 * * * *' for every 2 minutes)
  setUpdateInterval(cronExpression) {
    this.updateInterval = cronExpression;
    console.log(`⏱️  Update interval changed to: ${cronExpression}`);
  }
}

// Express API setup
const app = express();
app.use(express.json());

// Initialize agent (replace with your API key)
const agent = new SportMonksAgent(
  process.env.SPORTMONKS_API_KEY || 'YOUR_API_KEY_HERE',
  '*/1 * * * *' // Update every 1 minute
);

agent.initialize();

// API Endpoints

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'active',
    agent: 'SportMonks Agent',
    lastUpdate: agent.cache.lastUpdate
  });
});

// Get league standings (from cache)
app.get('/standings', (req, res) => {
  const standings = agent.getStandings();
  res.json({
    success: true,
    data: standings
  });
});

// Get live scores (from cache)
app.get('/live-scores', (req, res) => {
  const liveScores = agent.getLiveScores();
  res.json({
    success: true,
    data: liveScores
  });
});

// Get all cached data
app.get('/cache', (req, res) => {
  const cache = agent.getCache();
  res.json({
    success: true,
    data: cache
  });
});

// Trigger manual update
app.post('/update', async (req, res) => {
  try {
    await agent.fetchData();
    res.json({
      success: true,
      message: 'Data updated successfully',
      lastUpdate: agent.cache.lastUpdate
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Change league
app.post('/league', (req, res) => {
  const { league } = req.body;
  
  if (!league) {
    return res.status(400).json({
      success: false,
      error: 'League parameter required'
    });
  }
  
  agent.setLeague(league);
  res.json({
    success: true,
    message: `League changed to ${league}`,
    availableLeagues: Object.keys(agent.leagues)
  });
});

// Get available leagues
app.get('/leagues', (req, res) => {
  res.json({
    success: true,
    leagues: agent.leagues
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌐 SportMonks Agent API running on port ${PORT}`);
  console.log(`📍 Endpoints:`);
  console.log(`   GET  /health       - Check agent status`);
  console.log(`   GET  /standings    - Get league standings`);
  console.log(`   GET  /live-scores  - Get live match scores`);
  console.log(`   GET  /cache        - Get all cached data`);
  console.log(`   POST /update       - Trigger manual update`);
  console.log(`   POST /league       - Change league`);
  console.log(`   GET  /leagues      - List available leagues`);
});

module.exports = { SportMonksAgent, app };