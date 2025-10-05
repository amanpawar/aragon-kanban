import React from 'react';
import { Plus, ArrowLeft, Moon, Sun, Settings } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Header.css';

const Header = ({ currentBoard, onBackToBoards, showBackButton, onCreateBoard }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          {showBackButton && (
            <button 
              className="back-button"
              onClick={onBackToBoards}
              aria-label="Back to boards"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h1 className="header-title">
            {currentBoard ? currentBoard.title : 'Kanban Boards'}
          </h1>
        </div>
        
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {!showBackButton && (
            <button
              className="create-board-button"
              onClick={onCreateBoard}
              aria-label="Create new board"
            >
              <Plus size={20} />
              <span>New Board</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
