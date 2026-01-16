// src/pages/TodoListPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { TodoItem } from '../types';

interface TodoListPageProps {
  todos: TodoItem[];
  onDelete: (id: string) => void;
}

const TodoListPage: React.FC<TodoListPageProps> = ({ todos, onDelete }) => {
  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>งานของฉัน ({todos.length})</h2>
        <Link to="/add" className="btn btn-primary" style={{ width: 'auto', textDecoration: 'none' }}>+ เพิ่มงาน</Link>
      </div>

      {todos.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', color: '#94a3b8' }}>ยังไม่มีรายการบันทึก...</div>
      ) : (
        todos.map((todo) => (
          <div key={todo.id} className="todo-item">
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{todo.text}</div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px' }}>{todo.createdAt}</div>
            </div>
            <button 
              onClick={() => onDelete(todo.id)}
              style={{ background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer', fontSize: '0.9rem' }}
              onMouseOver={(e) => (e.currentTarget.style.color = '#ef4444')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#cbd5e1')}
            >
              ลบ
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoListPage;