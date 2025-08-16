// src/StudyForm.tsx

import React, { useState } from 'react';

type Props = {
  onAdd: (subject: string, hours: number) => void;
};

const StudyForm: React.FC<Props> = ({ onAdd }) => {
  const [subject, setSubject] = useState('');
  const [hours, setHours] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || hours <= 0) return;
    onAdd(subject, hours);
    setSubject('');
    setHours(0);
  };

  return (
    <form onSubmit={handleSubmit} className="chart-container">
      <h3>Add Study Data</h3>
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        required
        style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}
      />
      <input
        type="number"
        placeholder="Hours"
        value={hours}
        onChange={(e) => setHours(Number(e.target.value))}
        required
        min={0}
        style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}
      />
      <button type="submit" style={{ padding: '0.5rem 1rem' }}>Add</button>
    </form>
  );
};

export default StudyForm;
