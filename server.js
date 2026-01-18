const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'Digital Twin API is running' });
});

// Placeholder for weather data
app.get('/api/weather/:lat/:lon', async (req, res) => {
  const { lat, lon } = req.params;
  // TODO: Integrate with OpenWeatherMap API
  res.json({
    temperature: 20,
    humidity: 60,
    pressure: 1013,
    lat,
    lon
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Digital Twin server running on port ${PORT}`);
});