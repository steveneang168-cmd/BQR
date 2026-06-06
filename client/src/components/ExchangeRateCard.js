import React from 'react';
import './ExchangeRateCard.css';

const ExchangeRateCard = ({ rate, onRefresh }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="rate-card">
      <div className="rate-content">
        <div className="rate-display">
          <div className="currency-box from">
            <span className="currency-symbol">$</span>
            <span className="currency-label">USD</span>
            <span className="currency-value">1</span>
          </div>
          <div className="exchange-icon">⇌</div>
          <div className="currency-box to">
            <span className="currency-symbol">៛</span>
            <span className="currency-label">KHR</span>
            <span className="currency-value">{rate.rate.toFixed(2)}</span>
          </div>
        </div>
        <div className="rate-info">
          <p className="last-updated">Last updated: {formatDate(rate.timestamp)}</p>
          <button className="refresh-btn" onClick={onRefresh}>🔄 Refresh</button>
        </div>
      </div>
    </div>
  );
};

export default ExchangeRateCard;
