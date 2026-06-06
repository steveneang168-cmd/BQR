import React, { useState, useEffect } from 'react';
import './RateHistory.css';

const RateHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [limit, setLimit] = useState(24);

  useEffect(() => {
    fetchHistory();
  }, [limit]);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/rate-history?limit=${limit}`);
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="history-card">
      <div className="history-header">
        <h2>Exchange Rate History</h2>
        <select value={limit} onChange={(e) => setLimit(e.target.value)}>
          <option value={24}>Last 24 hours</option>
          <option value={100}>Last 100 records</option>
          <option value={500}>Last 500 records</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading history...</div>
      ) : (
        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>USD</th>
                <th>KHR</th>
                <th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {history.length > 0 ? (
                history.map((record) => (
                  <tr key={record.id}>
                    <td>{formatTime(record.timestamp)}</td>
                    <td>${record.usd}</td>
                    <td>៛{record.khr.toFixed(0)}</td>
                    <td>{record.rate.toFixed(2)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="no-data">No history available</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RateHistory;
