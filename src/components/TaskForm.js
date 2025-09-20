import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      // Ahora pasamos la categoría a la función onAddTask
      onAddTask({ title, category });
      setTitle('');
      setCategory('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Escribe una nueva tarea..."
        className="task-input"
      />
      <input
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Categoría (ej. Personal)"
        className="task-input"
      />
      <button type="submit" className="add-task-btn">
        Agregar Tarea
      </button>
    </form>
  );
}

export default TaskForm;
