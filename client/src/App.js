import React, { useState, useEffect } from 'react';
import './App.css';
import ExchangeRateCard from './components/ExchangeRateCard';
import Converter from './components/Converter';
import RateHistory from './components/RateHistory';

function App() {
  const [currentRate, setCurrentRate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCurrentRate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/current-rate');
      const data = await response.json();
      setCurrentRate(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch exchange rate');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentRate();
    // Fetch rate every 5 minutes
    const interval = setInterval(fetchCurrentRate, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>💱 KHR/USD Exchange Rate Tracker</h1>
          <p>Real-time Khmer Riel to US Dollar Exchange Rates</p>
        </header>

        {error && <div className="error-message">{error}</div>}
        
        {loading && !currentRate ? (
          <div className="loading">Loading exchange rate...</div>
        ) : (
          <>
            {currentRate && <ExchangeRateCard rate={currentRate} onRefresh={fetchCurrentRate} />}
            <Converter currentRate={currentRate} />
            <RateHistory />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
