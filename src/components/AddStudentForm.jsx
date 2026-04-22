// src/components/AddStudentForm.jsx
import { useState } from 'react';

function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = () => {
    const trimmedName = name.trim();
    const parsedScore = parseInt(score, 10);

    if (!trimmedName) return;
    if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) return;

    onAdd({ name: trimmedName, score: parsedScore });
    setName('');
    setScore('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <section className="form-section">
      <h2 className="form-section-title">Enrol New Student</h2>
      <div className="form-row">
        <div className="form-group name-group">
          <label className="form-label" htmlFor="student-name">Full Name</label>
          <input
            id="student-name"
            className="form-input"
            type="text"
            placeholder="e.g. Anika Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={60}
          />
        </div>
        <div className="form-group score-group">
          <label className="form-label" htmlFor="student-score">Score (0–100)</label>
          <input
            id="student-score"
            className="form-input"
            type="number"
            placeholder="e.g. 78"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            onKeyDown={handleKeyDown}
            min={0}
            max={100}
          />
        </div>
        <button className="btn-add" onClick={handleSubmit}>
          + Add Student
        </button>
      </div>
    </section>
  );
}

export default AddStudentForm;
