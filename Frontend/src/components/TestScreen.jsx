import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function TestScreen({ onFinish, onCancel }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes = 600 seconds
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const submittedRef = useRef(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    axios
      .get(`${API}/test/questions`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setQuestions(Array.isArray(res.data) ? res.data : []);
        setLoading(false);
      })
      .catch(() => {
        alert('Failed to load questions');
        setLoading(false);
      });
  }, []);

  const submitTest = async () => {
    if (submittedRef.current || submitting) return;
    submittedRef.current = true;
    setSubmitting(true);

    const payloadAnswers = {};
    questions.forEach((q) => {
      payloadAnswers[q._id] = answers[q._id] !== undefined ? answers[q._id] : -1;
    });

    try {
      const { data } = await axios.post(
        `${API}/test/submit`,
        { answers: payloadAnswers },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onFinish(data);
    } catch (err) {
      submittedRef.current = false;
      setSubmitting(false);
      alert('Failed to submit test');
    }
  };

  useEffect(() => {
    if (loading) return;
    if (timeLeft <= 0) {
      submitTest();
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, loading]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) return <div className="container">Loading questions...</div>;

  const answeredCount = Object.keys(answers).length;

  return (
    <div className="container">
      <div className="header">
        <div>
          <h2>Online Test ({questions.length} Questions)</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            Answered: {answeredCount} / {questions.length}
          </p>
        </div>
        <div className="timer">Time Left: {formatTime(timeLeft)}</div>
      </div>

      {questions.map((q, idx) => (
        <div className="card" key={q._id}>
          <h4 style={{ marginTop: 0 }}>
            {idx + 1}. {q.questionText}
          </h4>
          {q.options.map((opt, optIdx) => (
            <div
              key={optIdx}
              className={`option ${answers[q._id] === optIdx ? 'selected' : ''}`}
              onClick={() => setAnswers({ ...answers, [q._id]: optIdx })}
            >
              {opt}
            </div>
          ))}
        </div>
      ))}

      <div style={{ display: 'flex', gap: '12px' }}>
        <button onClick={submitTest} disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Test'}
        </button>
        <button className="secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
      </div>
    </div>
  );
}