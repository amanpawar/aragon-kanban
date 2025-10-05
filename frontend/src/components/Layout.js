import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Layout.css';

const Layout = ({ children, boards, currentBoard, onBoardSelect, onCreateBoard }) => {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleBoardSelect = (board) => {
    console.log('Layout: Board selected:', board);
    onBoardSelect(board);
    navigate(`/board/${board.id}`);
    setSidebarOpen(false);
  };

  return (
    <div className={`layout ${theme}`}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="sidebar-overlay" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">III</div>
            <span className="logo-text">kanban</span>
          </div>
          <button 
            className="sidebar-toggle mobile-only"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-content">
          <div className="boards-section">
            <h3 className="boards-title">ALL BOARDS ({boards?.length || 0})</h3>
            <div className="boards-list">
              {boards && boards.map((board) => {
                const isActive = currentBoard?.id === board.id;
                console.log(`Board ${board.id} (${board.title}) - isActive: ${isActive}, currentBoard:`, currentBoard);
                return (
                  <button
                    key={board.id}
                    className={`board-item ${isActive ? 'active' : ''}`}
                    onClick={() => handleBoardSelect(board)}
                  >
                  <div className="board-icon">
                    <div className="board-icon-grid">
                      <div className="grid-dot"></div>
                      <div className="grid-dot"></div>
                      <div className="grid-dot"></div>
                      <div className="grid-dot"></div>
                    </div>
                  </div>
                  <span className="board-name">{board.title}</span>
                </button>
                );
              })}
              
              <button 
                className="create-board-button"
                onClick={onCreateBoard}
              >
                <div className="board-icon">
                  <div className="board-icon-grid">
                    <div className="grid-dot"></div>
                    <div className="grid-dot"></div>
                    <div className="grid-dot"></div>
                    <div className="grid-dot"></div>
                  </div>
                </div>
                <span className="board-name">+ Create New Board</span>
              </button>
            </div>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="theme-toggle">
            <button 
              className="theme-toggle-button"
              onClick={() => {
                console.log('Theme toggle clicked, current theme:', theme);
                toggleTheme();
              }}
            >
              <div className="theme-toggle-slider">
                <div className={`theme-toggle-handle ${theme === 'dark' ? 'dark' : 'light'}`}>
                  {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                </div>
              </div>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <div className="main-header">
          <button 
            className="sidebar-toggle desktop-hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>
          <h1 className="board-title">{currentBoard?.title || 'Select a Board'}</h1>
        </div>
        
        <div className="main-body">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
