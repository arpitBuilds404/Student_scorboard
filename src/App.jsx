// src/App.jsx
import { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';

const SEED_STUDENTS = [
  { id: 1, name: 'Anika Sharma',   score: 87 },
  { id: 2, name: 'Rohan Mehta',    score: 34 },
  { id: 3, name: 'Priya Kapoor',   score: 72 },
  { id: 4, name: 'Arjun Verma',    score: 55 },
  { id: 5, name: 'Sneha Iyer',     score: 21 },
];

let nextId = SEED_STUDENTS.length + 1;

function App() {
  const [students, setStudents] = useState(SEED_STUDENTS);
  const [flash, setFlash] = useState({ show: false, msg: '' });
  const flashTimer = useRef(null);

  const showFlash = (msg) => {
    clearTimeout(flashTimer.current);
    setFlash({ show: true, msg });
    flashTimer.current = setTimeout(() => setFlash({ show: false, msg: '' }), 2200);
  };

  const handleAddStudent = useCallback(({ name, score }) => {
    const newStudent = { id: nextId++, name, score };
    setStudents((prev) => [newStudent, ...prev]);
    showFlash(`✓  ${name} added successfully`);
  }, []);

  const handleUpdateScore = useCallback((id, newScore) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, score: newScore } : s))
    );
    showFlash(`✓  Score updated to ${newScore}`);
  }, []);

  return (
    <div className="app-wrapper">
      <Header />
      <StatsBar students={students} />
      <AddStudentForm onAdd={handleAddStudent} />
      <StudentTable students={students} onUpdateScore={handleUpdateScore} />

      {/* Toast flash notification */}
      <div className={`flash ${flash.show ? 'show' : ''}`}>
        {flash.msg}
      </div>
    </div>
  );
}

export default App;
