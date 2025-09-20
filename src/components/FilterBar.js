import React from 'react';

function FilterBar({ searchTerm, setSearchTerm, filter, setFilter, categoryFilter, setCategoryFilter, categories }) {
  return (
    <div className="filter-bar flex flex-col md:flex-row gap-4 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg shadow-inner">
      <input
        type="text"
        placeholder="Buscar tareas..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full md:w-1/3 p-2 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)}
        className="w-full md:w-1/3 p-2 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Todas</option>
        <option value="pending">Pendientes</option>
        <option value="completed">Completadas</option>
      </select>
      <select 
        value={categoryFilter} 
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="w-full md:w-1/3 p-2 rounded-md border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Todas las categorías</option>
        {categories.map(category => (
            <option key={category} value={category}>{category}</option>
        ))}
      </select>
    </div>
  );
}

export default FilterBar;
