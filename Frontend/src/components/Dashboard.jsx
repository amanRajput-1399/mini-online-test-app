import { useState, useEffect } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function Dashboard({ user, onStartTest, onViewResult, onOpenAdmin, onLogout }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    axios
      .get(`${API}/test/history`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setHistory(Array.isArray(res.data) ? res.data : []))
      .catch((err) => {
        console.error('Failed to load history:', err.response?.data || err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const bestScore = history.length
    ? Math.max(...history.map((item) => item.score ?? 0))
    : 0;
  const totalQuestions = history[0]?.totalQuestions || 10;

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return new Date(dateStr).toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h2>Hello, {user?.name || 'Student'}</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            Ready to start your 10-minute test or review your past attempts?
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="secondary" onClick={onOpenAdmin}>
            + Add Question
          </button>
          <button className="danger" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-label">Total Attempts</div>
          <div className="stat-value">{history.length}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Best Score</div>
          <div className="stat-value">
            {bestScore} / {totalQuestions}
          </div>
        </div>
        <div className="stat-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <button onClick={onStartTest} style={{ width: '100%', padding: '12px 18px' }}>
            Start 10-Minute Test
          </button>
        </div>
      </div>

      <h3 style={{ marginTop: '24px', marginBottom: '8px' }}>Past Attempts History</h3>

      {loading ? (
        <p style={{ color: '#64748b' }}>Loading attempt history...</p>
      ) : history.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', color: '#64748b' }}>
          No attempts yet. Click <strong>Start 10-Minute Test</strong> above to begin!
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Score</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {history.map((attempt, index) => (
              <tr key={attempt._id || index}>
                <td>{index + 1}</td>
                <td>{formatDate(attempt.createdAt)}</td>
                <td>
                  <span className="score-badge">
                    {attempt.score} / {attempt.totalQuestions}
                  </span>
                </td>
                <td>
                  <button className="secondary" onClick={() => onViewResult(attempt)}>
                    View Answers
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}