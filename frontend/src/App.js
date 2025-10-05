import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { BoardProvider } from './context/BoardContext';
import AppContent from './components/AppContent';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <BoardProvider>
        <AppContent />
      </BoardProvider>
    </ThemeProvider>
  );
}

export default App;