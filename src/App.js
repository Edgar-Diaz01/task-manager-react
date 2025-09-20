import React from 'react';
import { useTasks } from './hooks/useTasks';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useTheme } from './context/ThemeContext';
import TaskCard from './components/TaskCard';

function App() {
  const { tasks, getFilteredTasks, reorderTasks, addTask, deleteTask, updateTask, searchTerm, setSearchTerm, filter, setFilter, categoryFilter, setCategoryFilter } = useTasks();
  const { isDarkMode, toggleTheme } = useTheme();

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    const startListId = source.droppableId;
    const endListId = destination.droppableId;

    // Si se mueve dentro de la misma lista
    if (startListId === endListId) {
      reorderTasks(source.source.index, destination.index);
    } else {
      // Si se mueve entre listas (Pendientes a Completadas o viceversa)
      const taskId = parseInt(draggableId, 10);
      const taskToMove = tasks.find(task => task.id === taskId);
      if (taskToMove) {
        updateTask(taskId, { completed: endListId === 'completed-list' });
      }
    }
  };

  const displayedTasks = getFilteredTasks();
  const pendingTasks = displayedTasks.filter(task => !task.completed);
  const completedTasks = displayedTasks.filter(task => task.completed);
  const categories = [...new Set((tasks || []).map(task => task.category))];

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className={`app-container ${isDarkMode ? 'dark-mode' : ''}`}>
        
        <ToastContainer />
        <div className="header">
          {/* Contenedor de los títulos */}
          <div className="header-titles">
            <h1>SEMANA 09 - Lab REACT</h1>
            <h1>Gestor de Tareas</h1>
          </div>
          <button onClick={toggleTheme} className="theme-toggle-btn">
            {isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}
          </button>          
        </div>

        
        <TaskForm onAddTask={addTask} />
        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filter={filter}
          setFilter={setFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          categories={categories}
        />
        
        <div className="main-content">
          {/* Contenedor de Tareas Pendientes */}
          <div className="list-container">
            <h2 className="list-title">Pendientes</h2>
            <Droppable droppableId="pending-list">
              {(provided) => (
                <ul
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="task-list"
                >
                  {pendingTasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                      {(provided) => (
                        <li
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="task-item"
                        >
                          <TaskCard
                            task={task}
                            onUpdateTask={updateTask}
                            onDeleteTask={deleteTask}
                          />
                        </li>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </ul>
              )}
            </Droppable>
          </div>

          {/* Contenedor de Tareas Completadas */}
          <div className="list-container">
            <h2 className="list-title">Completadas</h2>
            <Droppable droppableId="completed-list">
              {(provided) => (
                <ul
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="task-list"
                >
                  {completedTasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                      {(provided) => (
                        <li
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="task-item"
                        >
                          <TaskCard
                            task={task}
                            onUpdateTask={updateTask}
                            onDeleteTask={deleteTask}
                          />
                        </li>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </ul>
              )}
            </Droppable>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
}

export default App;
