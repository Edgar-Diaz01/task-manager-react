import { useState } from 'react';
import useLocalStorage from './useLocalStorage';
import { toast } from 'react-toastify';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' o el nombre de una categoría

  // Función para agregar una nueva tarea
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      title: task.title,
      completed: false,
      category: task.category,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
    toast.success('Tarea agregada con éxito!');
  };

  // Función para eliminar una tarea por su ID
  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    toast.error('Tarea eliminada.');
  };

  // Función para actualizar una tarea existente
  const updateTask = (id, updatedTask) => {
    setTasks(prevTasks =>
      prevTasks.map(task => (task.id === id ? { ...task, ...updatedTask } : task))
    );
    toast.info('Tarea actualizada.');
  };

  // Función para reordenar las tareas (usada por Drag & Drop)
  const reorderTasks = (sourceIndex, destinationIndex) => {
    if (destinationIndex === null) return;
    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(sourceIndex, 1);
    items.splice(destinationIndex, 0, reorderedItem);
    setTasks(items);
  };

  // Función para filtrar y buscar las tareas
  const getFilteredTasks = () => {
    let filteredTasks = tasks;

    // 1. Filtrar por estado (completada/pendiente)
    if (filter === 'completed') {
      filteredTasks = filteredTasks.filter(task => task.completed);
    } else if (filter === 'pending') {
      filteredTasks = filteredTasks.filter(task => !task.completed);
    }

    // 2. Filtrar por categoría
    if (categoryFilter !== 'all') {
        filteredTasks = filteredTasks.filter(task => task.category === categoryFilter);
    }

    // 3. Filtrar por texto de búsqueda
    if (searchTerm) {
      filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filteredTasks;
  };

  // Devolver las funciones y los estados que los componentes necesitan
  return {
    tasks,
    addTask,
    deleteTask,
    updateTask,
    reorderTasks,
    getFilteredTasks,
    searchTerm,
    setSearchTerm,
    filter,
    setFilter,
    categoryFilter,
    setCategoryFilter,
  };
}
