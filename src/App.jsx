import { useState } from 'react';
import './App.css';

function TodoApp() {
  // 2. Struktur Data: State untuk menyimpan daftar todo
  const [todos, setTodos] = useState([
    { id: 1, text: 'Belajar React Dasar', completed: true },
    { id: 2, text: 'Membuat Todo List App', completed: false },
  ]);

  // State untuk controlled component pada input form
  const [inputText, setInputText] = useState('');

  // 3. Tambah Item: Event handler form submit
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newTodo = {
      id: Date.now(), // Memakai timestamp sebagai ID unik
      text: inputText,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputText(''); // Reset input form
  };

  // 5. Tandai Selesai: Toggle status completed
  const handleToggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 6. Hapus Item: Filter array berdasarkan ID
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>Todo List App</h1>

      {/* 3. Controlled Component Form */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          placeholder="Tambah tugas baru..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="todo-input"
        />
        <button type="submit" className="btn btn-add">
          Tambah
        </button>
      </form>

      {/* 4. Render Daftar Todo */}
      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-message">Belum ada tugas.</p>
        ) : (
          todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <label className="todo-content">
                {/* 5. Checkbox untuk tandai selesai */}
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                />
                {/* Conditional Rendering Gaya Teks */}
                <span
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#888' : '#333',
                  }}
                >
                  {todo.text}
                </span>
              </label>

              {/* 6. Tombol Hapus */}
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="btn btn-delete"
              >
                Hapus
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TodoApp;