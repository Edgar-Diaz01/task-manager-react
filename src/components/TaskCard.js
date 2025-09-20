import React, { useState } from 'react';
import { toast } from 'react-toastify';

function TaskCard({ task, onUpdateTask, onDeleteTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleUpdate = () => {
    if (newTitle.trim() === '') {
      onDeleteTask(task.id);
      toast.info('Tarea eliminada por estar vacía.');
      return;
    }
    onUpdateTask(task.id, { title: newTitle });
    setIsEditing(false);
    toast.success('Tarea actualizada con éxito.');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleUpdate();
    }
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onBlur={handleUpdate}
          onKeyPress={handleKeyPress}
          autoFocus
        />
      ) : (
        <span
          className="task-title"
          onClick={() => onUpdateTask(task.id, { completed: !task.completed })}
        >
          {task.title}
        </span>
      )}

      <div className="task-actions">
        <button onClick={() => setIsEditing(!isEditing)} className="edit-btn">
          {isEditing ? 'Cancelar' : 'Editar'}
        </button>
        <button onClick={() => onDeleteTask(task.id)} className="delete-btn">
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
