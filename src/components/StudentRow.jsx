// src/components/StudentRow.jsx
import { useState } from 'react';

function StudentRow({ student, index, onUpdateScore }) {
  const [editScore, setEditScore] = useState(String(student.score));

  const isPassing = student.score >= 40;

  // Colour-code score visually
  const scoreClass =
    student.score >= 75
      ? 'score-high'
      : student.score >= 40
      ? 'score-mid'
      : 'score-low';

  const handleUpdate = () => {
    const parsed = parseInt(editScore, 10);
    if (isNaN(parsed) || parsed < 0 || parsed > 100) return;
    if (parsed !== student.score) {
      onUpdateScore(student.id, parsed);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate();
  };

  return (
    <tr className="student-row">
      {/* Index */}
      <td>
        <span className="row-index">{String(index + 1).padStart(2, '0')}</span>
      </td>

      {/* Name */}
      <td>
        <span className="student-name">{student.name}</span>
      </td>

      {/* Score display */}
      <td>
        <span className={`score-display ${scoreClass}`}>{student.score}</span>
      </td>

      {/* Pass / Fail status */}
      <td>
        {isPassing ? (
          <span className="status-badge pass">
            <span className="status-dot" />
            Pass
          </span>
        ) : (
          <span className="status-badge fail">
            <span className="status-dot" />
            Fail
          </span>
        )}
      </td>

      {/* Editable score input */}
      <td>
        <div className="score-input-cell">
          <div className="score-edit-wrap">
            <input
              className="score-edit-input"
              type="number"
              value={editScore}
              min={0}
              max={100}
              onChange={(e) => setEditScore(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label={`Edit score for ${student.name}`}
            />
            <button className="btn-update" onClick={handleUpdate}>
              Save
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;
