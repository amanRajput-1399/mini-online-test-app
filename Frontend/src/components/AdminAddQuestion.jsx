import { useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL;

export default function AdminAddQuestion({ onBack }) {
  const [questionText, setQuestionText] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correctOptionIndex, setCorrectOptionIndex] = useState(0);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });
    setSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${API}/test/questions`,
        {
          questionText: questionText.trim(),
          options: options.map((opt) => opt.trim()),
          correctOptionIndex: Number(correctOptionIndex),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setStatus({ type: 'success', text: 'New question added successfully!' });
      setQuestionText('');
      setOptions(['', '', '', '']);
      setCorrectOptionIndex(0);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Error while adding question.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h2>Admin: Add New Question</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            Add a new multiple-choice question and mark the correct answer.
          </p>
        </div>
        <button className="secondary" onClick={onBack}>
          Back to Dashboard
        </button>
      </div>

      {status.text && (
        <div
          className={`option ${status.type === 'success' ? 'correct' : 'wrong'}`}
          style={{ cursor: 'default', marginBottom: '16px' }}
        >
          {status.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label style={{ fontWeight: 600 }}>Question Text</label>
        <input
          type="text"
          placeholder="Enter your question here..."
          required
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          {options.map((opt, idx) => (
            <div key={idx}>
              <label style={{ fontWeight: 600 }}>Option {idx + 1}</label>
              <input
                type="text"
                placeholder={`Option ${idx + 1}`}
                required
                value={opt}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
              />
            </div>
          ))}
        </div>

        <label style={{ fontWeight: 600 }}>Correct Option</label>
        <select
          value={correctOptionIndex}
          onChange={(e) => setCorrectOptionIndex(e.target.value)}
        >
          <option value={0}>Option 1</option>
          <option value={1}>Option 2</option>
          <option value={2}>Option 3</option>
          <option value={3}>Option 4</option>
        </select>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save Question'}
          </button>
          <button type="button" className="secondary" onClick={onBack}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}