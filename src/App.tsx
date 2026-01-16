// src/App.tsx
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import TodoListPage from './pages/TodoListPage';
import AddTodoPage from './pages/AddTodoPage';
import type { TodoItem } from './types';
import './index.css';

function App() {
  const [todos, setTodos] = useState<TodoItem[]>([]);

  const handleAddTodo = (text: string) => {
    const newTodo: TodoItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      text: text,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    // ใช้ Functional Update เพื่อให้บันทึก 5 อันได้ครบ
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter(item => item.id !== id));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<TodoListPage todos={todos} onDelete={handleDelete} />} />
        <Route path="/add" element={<AddTodoPage onAddTodo={handleAddTodo} />} />
      </Routes>
    </Router>
  );
}

export default App;