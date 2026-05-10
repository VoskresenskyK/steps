import { useState } from 'react';
import './App.css'; // Импортируем наши стили

export default function App() {
  const [trainings, setTrainings] = useState([]);
  const [form, setForm] = useState({ date: '', distance: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const distance = parseFloat(form.distance);
    if (!form.date || isNaN(distance)) return;

    setTrainings(prev => {
      const existing = prev.find(t => t.date === form.date);
      let newList;

      if (existing) {
        newList = prev.map(t => 
          t.date === form.date ? { ...t, distance: t.distance + distance } : t
        );
      } else {
        newList = [...prev, { id: crypto.randomUUID(), date: form.date, distance }];
      }

      // Оставляем ТОЛЬКО ЭТО: от новых (больших) к старым (меньшим)
      return [...newList].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });

    setForm({ date: '', distance: '' });
  };

  const handleRemove = (id) => {
    setTrainings(prev => prev.filter(t => t.id !== id));
  };

  const handleEdit = (training) => {
    setForm({ date: training.date, distance: training.distance });
    handleRemove(training.id);
  };

  return (
    <div className="app-container">
      <form className="training-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Дата (ДД.ММ.ГГ)</label>
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Пройдено км</label>
          <input name="distance" type="number" step="0.1" value={form.distance} onChange={handleChange} required />
        </div>
        <button className="submit-btn" type="submit">ОК</button>
      </form>

      <div className="steps-table">
        <div className="table-header">
          <div>Дата</div>
          <div>Км</div>
          <div>Действия</div>
        </div>
        <div className="table-body">
          {trainings.map(t => (
            <div key={t.id} className="table-row">
              <div>{new Date(t.date).toLocaleDateString('ru-RU')}</div>
              <div>{t.distance.toFixed(1)}</div>
              <div className="actions-cell">
                <button className="action-btn" onClick={() => handleEdit(t)}>✎</button>
                <button className="action-btn remove" onClick={() => handleRemove(t.id)}>✘</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}