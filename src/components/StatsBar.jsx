// src/components/StatsBar.jsx

function StatsBar({ students }) {
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const failed = total - passed;
  const avg =
    total === 0
      ? 0
      : Math.round(students.reduce((sum, s) => sum + s.score, 0) / total);

  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-label">Total Students</span>
        <span className="stat-value">{total}</span>
      </div>
      <div className="stat-card pass-card">
        <span className="stat-label">Passed</span>
        <span className="stat-value">{passed}</span>
      </div>
      <div className="stat-card fail-card">
        <span className="stat-label">Failed</span>
        <span className="stat-value">{failed}</span>
      </div>
      <div className="stat-card avg-card">
        <span className="stat-label">Avg Score</span>
        <span className="stat-value">{avg}</span>
      </div>
    </div>
  );
}

export default StatsBar;
