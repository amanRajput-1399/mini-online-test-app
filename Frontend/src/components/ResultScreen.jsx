export default function ResultScreen({ result, onBack }) {
  const details = Array.isArray(result?.details) ? result.details : [];
  const totalQuestions = result?.totalQuestions ?? details.length;
  const score = result?.score ?? 0;
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="container">
      <div className="header">
        <div>
          <h2>Test Result</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b' }}>
            Review your answers and see which questions you got right.
          </p>
        </div>
        <button onClick={onBack}>Back to Dashboard</button>
      </div>

      <div className="stats-row">
        <div className="stat-box">
          <div className="stat-label">Your Score</div>
          <div className="stat-value">
            {score} / {totalQuestions}
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Accuracy</div>
          <div className="stat-value">{percentage}%</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Questions</div>
          <div className="stat-value">{totalQuestions}</div>
        </div>
      </div>

      {details.map((item, idx) => (
        <div className="card" key={idx}>
          <h4 style={{ marginTop: 0, marginBottom: '12px' }}>
            {idx + 1}. {item.questionText}{' '}
            <span style={{ color: item.isCorrect ? '#16a34a' : '#dc2626', fontWeight: 700 }}>
              ({item.isCorrect ? 'Correct' : 'Incorrect'})
            </span>
          </h4>

          {item.options.map((opt, optIdx) => {
            let className = 'option';
            if (optIdx === item.correctOptionIndex) className += ' correct';
            else if (optIdx === item.selectedOptionIndex && !item.isCorrect) className += ' wrong';

            return (
              <div key={optIdx} className={className} style={{ cursor: 'default' }}>
                {opt}
                {optIdx === item.correctOptionIndex && ' ✓ (Correct Answer)'}
                {optIdx === item.selectedOptionIndex &&
                  optIdx !== item.correctOptionIndex &&
                  ' ✗ (Your Answer)'}
              </div>
            );
          })}

          {item.selectedOptionIndex === -1 && (
            <p style={{ color: '#dc2626', fontSize: '0.9rem', marginBottom: 0, fontWeight: 600 }}>
              Not attempted
            </p>
          )}
        </div>
      ))}
    </div>
  );
}