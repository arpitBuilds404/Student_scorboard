// src/components/StudentTable.jsx
import StudentRow from './StudentRow';

function StudentTable({ students, onUpdateScore }) {
  return (
    <section className="table-section">
      <div className="table-header-bar">
        <h2 className="table-title">All Students</h2>
        <span className="table-count-badge">
          {students.length} {students.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p className="empty-title">No students enrolled yet</p>
          <p className="empty-sub">Use the form above to add your first student.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>#</th>
                <th style={{ textAlign: 'left' }}>Student Name</th>
                <th>Score</th>
                <th>Status</th>
                <th>Update Score</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student, index) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  index={index}
                  onUpdateScore={onUpdateScore}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default StudentTable;
