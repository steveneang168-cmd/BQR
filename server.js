const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// In-memory storage for exchange rates
let exchangeRates = [];

// Fetch current exchange rate from API
const fetchExchangeRate = async () => {
  try {
    // Using exchangerate-api.com (free tier available)
    const response = await axios.get(
      `https://api.exchangerate-api.com/v4/latest/USD`
    );
    
    const rate = response.data.rates.KHR;
    const timestamp = new Date();
    
    const rateData = {
      id: Date.now(),
      usd: 1,
      khr: rate,
      rate: rate,
      timestamp: timestamp,
      date: timestamp.toISOString().split('T')[0]
    };
    
    // Keep last 1000 records
    exchangeRates.unshift(rateData);
    if (exchangeRates.length > 1000) {
      exchangeRates.pop();
    }
    
    return rateData;
  } catch (error) {
    console.error('Error fetching exchange rate:', error.message);
    return null;
  }
};

// Get current exchange rate
app.get('/api/current-rate', async (req, res) => {
  try {
    const rate = await fetchExchangeRate();
    if (rate) {
      res.json(rate);
    } else {
      res.status(500).json({ error: 'Failed to fetch exchange rate' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get rate history
app.get('/api/rate-history', (req, res) => {
  const limit = req.query.limit || 100;
  res.json(exchangeRates.slice(0, limit));
});

// Get today's rates
app.get('/api/today-rates', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const todayRates = exchangeRates.filter(r => r.date === today);
  res.json(todayRates);
});

// Convert KHR to USD
app.post('/api/convert', async (req, res) => {
  try {
    const { amount, from } = req.body;
    const rate = await fetchExchangeRate();
    
    if (!rate) {
      return res.status(500).json({ error: 'Failed to get exchange rate' });
    }
    
    let result;
    if (from === 'KHR') {
      result = amount / rate.rate;
    } else {
      result = amount * rate.rate;
    }
    
    res.json({
      amount,
      from,
      to: from === 'KHR' ? 'USD' : 'KHR',
      result: result.toFixed(2),
      rate: rate.rate,
      timestamp: rate.timestamp
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Exchange rate server is running' });
});

app.listen(PORT, () => {
  console.log(`Exchange rate server running on port ${PORT}`);
  // Fetch rate every 5 minutes
  setInterval(fetchExchangeRate, 5 * 60 * 1000);
});
