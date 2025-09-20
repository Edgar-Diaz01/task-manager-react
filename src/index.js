import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Esto importa el archivo de estilos
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import './global.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
