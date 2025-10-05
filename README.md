# Kanban Board Application

A modern, full-stack Kanban board application built with React frontend and Node.js backend. This application allows users to create, manage, and organize tasks across multiple boards with drag-and-drop functionality.

## 🚀 Features

### Core Features
- **Board Management**: Create, edit, and delete boards
- **Column Management**: Add, edit, and delete columns within boards
- **Task Management**: Create, edit, and delete tasks with rich metadata
- **Real-time Updates**: Instant UI updates with optimistic rendering

### Advanced Features
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Form Validation**: Comprehensive client-side and server-side validation
- **Task Priorities**: High, medium, and low priority levels with visual indicators
- **Due Dates**: Set and track task deadlines with overdue indicators
- **Labels**: Custom labels with colors for task categorization

### Technical Features
- **State Management**: React Context API for global state
- **API Integration**: RESTful API with proper error handling
- **Database**: PostgreSQL with Knex.js ORM
- **Authentication Ready**: JWT-based authentication structure
- **Logging**: Comprehensive logging with Winston
- **Performance**: Optimized database queries and React rendering

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Beautiful DnD** - Drag and drop functionality
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **Lucide React** - Modern icon library
- **CSS3** - Custom styling with CSS variables

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Knex.js** - SQL query builder and migrations
- **Winston** - Logging
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd aragon-kanban
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Database Setup

1. **Create PostgreSQL Database**:
   ```sql
   CREATE DATABASE kanban_db;
   ```

2. **Configure Environment Variables**:
   ```bash
   # Copy the example environment file
   cp backend/env.example backend/.env
   
   # Edit the .env file with your database credentials
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=kanban_db
   DB_USER=username
   DB_PASSWORD=password
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=jwt-key
   JWT_EXPIRES_IN=7d
   FRONTEND_URL=http://localhost:3000
   ```

3. **Run Database Migrations**:
   ```bash
   cd backend
   npm run migrate
   ```

4. **Run seed data ingestion**:
   ```bash
   npm run seed
   ```

### 4. Start the Application

#### Option 1: Start Both Services (Recommended)
```bash
# From the root directory
npm run dev
```

#### Option 2: Start Services Separately
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## 📁 Project Structure

```
aragon-kanban/
├── backend/                 # Node.js backend
│   ├── config/             # Database configuration
│   ├── migrations/         # Database migrations
│   ├── middleware/         # Express middleware
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   ├── logs/              # Log files
│   ├── server.js         # Main server file
│   └── package.json       # Backend dependencies
├── frontend/               # React frontend
│   ├── public/           # Static assets
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── context/      # React context providers
│   │   ├── services/     # API services
│   │   ├── App.js        # Main app component
│   │   └── index.js      # Entry point
│   └── package.json      # Frontend dependencies
├── package.json          # Root package.json
└── README.md            # This file
```

## 🔧 API Endpoints

### Boards
- `GET /api/boards` - Get all boards
- `GET /api/boards/:id` - Get board with columns and tasks
- `POST /api/boards` - Create new board
- `PUT /api/boards/:id` - Update board
- `DELETE /api/boards/:id` - Delete board

### Columns
- `GET /api/columns/board/:boardId` - Get columns for a board
- `POST /api/columns` - Create new column
- `PUT /api/columns/:id` - Update column
- `DELETE /api/columns/:id` - Delete column
- `PUT /api/columns/reorder` - Reorder columns

### Tasks
- `GET /api/tasks/column/:columnId` - Get tasks for a column
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/:id/move` - Move task between columns
- `PUT /api/tasks/reorder` - Reorder tasks

## 🎨 Usage Guide

### Creating Your First Board

1. **Start the Application**: Run `npm run dev` from the root directory
2. **Open Browser**: Navigate to http://localhost:3000
3. **Create Board**: Click "Create Board" and fill in the details
4. **Add Columns**: Use "Add Column" to create workflow stages
5. **Add Tasks**: Click "Add Task" in any column to create tasks

### Board Management

- **Create Board**: Click the "Create Board" button on the home page
- **Edit Board**: Click the menu button (⋮) on any board card
- **Delete Board**: Use the delete option in the board menu
- **Board Colors**: Customize board appearance with color picker

### Task Management

- **Create Task**: Click "Add Task" in any column
- **Edit Task**: Click the menu button (⋮) on any task
- **Set Priority**: Choose from Low, Medium, or High priority
- **Add Due Date**: Set deadlines for tasks
- **Add Labels**: Create custom labels with colors

### Column Management

- **Add Column**: Click "Add Column" in the board header
- **Edit Column**: Click the menu button (⋮) on any column header
- **Delete Column**: Use the delete option in the column menu

## 🎯 Key Features Explained

### Dark Mode
- **System Preference**: Automatically detects system theme preference
- **Manual Toggle**: Use the theme toggle button in the header
- **Persistent**: Theme choice is saved in localStorage
- **Smooth Transitions**: Animated transitions between themes

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Great experience on tablets
- **Desktop Enhanced**: Full features on desktop
- **Touch Friendly**: Touch-optimized interactions

