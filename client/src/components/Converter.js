import React, { useState } from 'react';
import './Converter.css';

const Converter = ({ currentRate }) => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/convert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: parseFloat(amount),
          from: fromCurrency
        })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Conversion error:', error);
      alert('Conversion failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSwapCurrency = () => {
    setFromCurrency(fromCurrency === 'USD' ? 'KHR' : 'USD');
    setResult(null);
  };

  return (
    <div className="converter-card">
      <h2>Currency Converter</h2>
      <div className="converter-content">
        <div className="input-group">
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setResult(null);
            }}
            placeholder="Enter amount"
            step="0.01"
            min="0"
          />
        </div>

        <div className="input-group">
          <label>From Currency</label>
          <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
            <option value="USD">USD ($)</option>
            <option value="KHR">KHR (៛)</option>
          </select>
        </div>

        <button className="swap-btn" onClick={handleSwapCurrency}>⇌ Swap</button>

        <button 
          className="convert-btn" 
          onClick={handleConvert}
          disabled={loading}
        >
          {loading ? 'Converting...' : 'Convert'}
        </button>
      </div>

      {result && (
        <div className="conversion-result">
          <div className="result-box">
            <span className="result-label">{result.from}</span>
            <span className="result-value">{result.amount}</span>
          </div>
          <div className="equals">=</div>
          <div className="result-box">
            <span className="result-label">{result.to}</span>
            <span className="result-value">{result.result}</span>
          </div>
          <div className="result-rate">
            Rate: 1 USD = {currentRate?.rate.toFixed(2)} KHR
          </div>
        </div>
      )}
    </div>
  );
};

export default Converter;
