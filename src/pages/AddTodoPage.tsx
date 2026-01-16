// src/pages/AddTodoPage.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface AddTodoPageProps {
  onAddTodo: (text: string) => void;
}

const AddTodoPage: React.FC<AddTodoPageProps> = ({ onAddTodo }) => {
  const [inputs, setInputs] = useState(['', '', '', '', '']);
  const navigate = useNavigate();

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validTodos = inputs.filter(t => t.trim() !== '');
    if (validTodos.length > 0) {
      validTodos.forEach(todo => onAddTodo(todo));
      navigate('/');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', fontWeight: 800 }}>เพิ่มรายการใหม่</h3>
        <form onSubmit={handleSubmit}>
          {inputs.map((val, i) => (
            <div key={i} className="input-group">
              <span style={{ width: '20px', fontWeight: 'bold', color: '#cbd5e1' }}>{i + 1}</span>
              <input
                className="input-field"
                placeholder="พิมพ์สิ่งที่จะทำ..."
                value={val}
                onChange={(e) => handleInputChange(i, e.target.value)}
              />
            </div>
          ))}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="button" onClick={() => navigate('/')} className="btn btn-ghost" style={{ flex: 1 }}>ยกเลิก</button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>บันทึกทั้งหมด</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTodoPage;