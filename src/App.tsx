import React, { useState } from 'react';
import MyChart from './MyChart';
import MultiChart from './MultiChart';
import StudyForm from './StudyForm';
import './styles.css';

const App: React.FC = () => {
  const [labels, setLabels] = useState<string[]>([
    'Math',
    'Science',
    'English',
    'History',
    'Art',
  ]);
  const [data, setData] = useState<number[]>([4, 5, 3, 6, 2]);

  const handleAddStudy = (subject: string, hours: number) => {
    setLabels((prev) => [...prev, subject]);
    setData((prev) => [...prev, hours]);
  };

  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>Study Tracker</h1>

      <StudyForm onAdd={handleAddStudy} />

      <section>
        <h2 style={{ textAlign: 'center' }}>Main Chart (Bar)</h2>
        <MyChart labels={labels} data={data} />
      </section>

      <hr style={{ margin: '40px 0' }} />

      <section>
        <MultiChart labels={labels} data={data} />
      </section>
    </div>
  );
};

export default App;
