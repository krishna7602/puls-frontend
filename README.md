# Puls Frontend

A modern, feature-rich React application for video management and processing. Built with **React 19**, **Vite**, and **Tailwind CSS**, this frontend provides a seamless user experience for uploading, managing, and viewing videos with real-time processing updates.

## 🎯 Overview

Puls Frontend is a comprehensive video management platform that enables users to upload, process, and share videos. The application features real-time progress tracking, role-based access control, and WebSocket integration for live updates during video processing.

### Key Features

- **User Authentication**: Secure login and registration with JWT token management
- **Video Management**: Upload, view, and manage video content
- **Real-time Updates**: WebSocket-powered live progress tracking during video processing
- **Role-Based Access Control**: Different permissions for admin, editor, and viewer roles
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Protected Routes**: Secure navigation with role-based protection
- **Video Processing**: Real-time monitoring of video processing pipeline

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Architecture](#project-architecture)
- [Component Documentation](#component-documentation)
- [Services & Utilities](#services--utilities)
- [Context API](#context-api)
- [Custom Hooks](#custom-hooks)
- [Available Scripts](#available-scripts)
- [Environment Configuration](#environment-configuration)
- [Contributing](#contributing)

## 🛠️ Tech Stack

### Core Framework
- **React** (v19.2.0) - UI library with latest features
- **Vite** (v7.2.4) - Fast build tool and dev server
- **React Router DOM** (v7.11.0) - Client-side routing

### Styling
- **Tailwind CSS** (v4.1.18) - Utility-first CSS framework
- **Tailwind CSS Vite Plugin** (v4.1.18) - Tailwind integration with Vite

### State Management & Communication
- **Socket.io Client** (v4.8.3) - Real-time bidirectional communication
- **React Context API** - Built-in state management

### HTTP & Utilities
- **Axios** (v1.13.2) - HTTP client with interceptors
- **Lucide React** (v0.562.0) - Beautiful SVG icons

### Development Tools
- **ESLint** (v9.39.1) - Code linting and quality
- **Vite Plugin React** (v5.1.1) - Fast refresh for React development

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/           # Reusable React components
│   │   ├── common/          # Shared UI components
│   │   │   ├── Loader.jsx              # Loading spinner component
│   │   │   ├── ProgressBar.jsx         # Progress indicator
│   │   │   └── ProtectedRoute.jsx      # Route protection wrapper
│   │   ├── layout/          # Layout components
│   │   │   ├── Navbar.jsx              # Header navigation
│   │   │   └── Sidebar.jsx             # Side navigation
│   │   └── video/           # Video-specific components
│   │       ├── VideoCard.jsx           # Individual video card
│   │       ├── VideoList.jsx           # Video grid/list view
│   │       ├── VideoPlayer.jsx         # Video playback component
│   │       └── VideoUpload.jsx         # Upload form component
│   │
│   ├── pages/               # Page components (routes)
│   │   ├── Dashboard.jsx             # Main dashboard view
│   │   ├── Login.jsx                 # Authentication page
│   │   ├── Upload.jsx                # Video upload page
│   │   └── VideoDetail.jsx           # Individual video detail view
│   │
│   ├── context/             # React Context for state management
│   │   ├── AuthContext.jsx           # Authentication state
│   │   └── SocketContext.jsx         # WebSocket connection state
│   │
│   ├── services/            # API and business logic
│   │   ├── api.js                    # Axios instance with interceptors
│   │   ├── auth.service.js           # Authentication API calls
│   │   └── video.service.js          # Video management API calls
│   │
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js                # Auth context consumer hook
│   │   ├── useSocket.js              # Socket context consumer hook
│   │   └── useVideoProgress.js       # Video progress tracking hook
│   │
│   ├── utils/               # Utility functions
│   │   ├── constants.js              # Application constants
│   │   └── helpers.js                # Helper functions
│   │
│   ├── App.jsx              # Root application component
│   ├── main.jsx             # Application entry point
│   ├── router.jsx           # Route configuration
│   ├── index.css            # Global styles
│   └── App.css              # App-specific styles
│
├── public/                  # Static assets
├── package.json             # Project dependencies
├── vite.config.js           # Vite configuration
├── eslint.config.js         # ESLint configuration
└── index.html               # HTML entry point
```

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/krishna7602/puls-frontend.git
   cd puls-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env` file in the root directory
   - Update `src/utils/constants.js` with your backend API URL:
   ```javascript
   export const API_BASE_URL = 'http://localhost:3000/api';
   ```

4. **Verify installation**
   ```bash
   npm run lint
   ```

## ▶️ Running the Application

### Development Mode
```bash
npm run dev
```
The application will start on `http://localhost:5173`

**Features in dev mode:**
- Hot Module Replacement (HMR) for instant code updates
- Source maps for easier debugging
- Vite dev server with API proxy

### Production Build
```bash
npm run build
```
Generates optimized production build in the `dist/` directory

### Preview Production Build
```bash
npm run preview
```
Starts a local server to preview the production build

### Code Quality
```bash
npm run lint
```
Runs ESLint to check code quality and style

## 🏗️ Project Architecture

### Component Architecture
The project follows a **layered component architecture**:

```
Pages (Route-based containers)
    ↓
Layout Components (Navbar, Sidebar)
    ↓
Feature Components (VideoCard, VideoUpload, etc.)
    ↓
Common Components (Loader, ProgressBar, ProtectedRoute)
```

### Data Flow
```
Components
    ↓
Custom Hooks (useAuth, useSocket)
    ↓
Context API (AuthContext, SocketContext)
    ↓
Services (api, auth.service, video.service)
    ↓
Backend API / WebSocket
```

### API Integration
- **Axios Instance**: Centralized in `api.js` with:
  - Automatic JWT token injection in request headers
  - Global error handling with 401 redirect
  - Base URL configuration
  - Content-type headers

## 📦 Component Documentation

### Common Components

#### Loader.jsx
Animated loading spinner for async operations
- **Props**: `size` ('sm'|'md'|'lg'), `text` (string)
- **Usage**: Display during data fetching

#### ProgressBar.jsx
Visual progress indicator for file uploads and processing
- **Props**: `progress` (0-100), `label` (string)
- **Usage**: Show upload/processing progress

#### ProtectedRoute.jsx
Route wrapper for authentication and authorization
- **Props**: `children`, `allowedRoles` (array)
- **Usage**: Protect routes and enforce role-based access

### Layout Components

#### Navbar.jsx
Top navigation bar with user menu and logout
- **Features**: User profile display, logout functionality

#### Sidebar.jsx
Side navigation with menu items and routing
- **Features**: Navigation links, role-based menu items

### Video Components

#### VideoCard.jsx
Individual video card in grid/list view
- **Props**: `video` (object), `onSelect` (function)
- **Features**: Thumbnail, title, metadata, action buttons

#### VideoList.jsx
Container for displaying multiple videos
- **Features**: Grid layout, filtering, sorting

#### VideoPlayer.jsx
Video playback component with controls
- **Props**: `videoUrl`, `onComplete` (function)
- **Features**: Play/pause, volume control, progress bar

#### VideoUpload.jsx
Form for uploading new videos
- **Features**: File selection, metadata entry, progress tracking

## 🔧 Services & Utilities

### API Service (`services/api.js`)
Configured Axios instance with:
- Base URL pointing to backend API
- Request interceptor for JWT token injection
- Response interceptor for error handling
- 401 status auto-logout

### Authentication Service (`services/auth.service.js`)
Methods:
- `login(credentials)` - User authentication
- `register(userData)` - New user registration
- `logout()` - Clear authentication
- `getCurrentUser()` - Retrieve stored user data

### Video Service (`services/video.service.js`)
Methods:
- `getVideos()` - Fetch all videos
- `getVideoById(id)` - Fetch specific video
- `uploadVideo(formData)` - Upload new video
- `deleteVideo(id)` - Remove video
- `updateVideo(id, data)` - Update video metadata

### Constants (`utils/constants.js`)
- API base URL
- Role definitions
- API endpoints
- Configuration values

### Helpers (`utils/helpers.js`)
Utility functions for:
- Date formatting
- File size conversion
- URL parsing
- String manipulation

## 🎨 Context API

### AuthContext
Manages authentication state globally
```jsx
{
  user: { id, email, role, organization },
  loading: boolean,
  login: async (credentials) => void,
  register: async (userData) => void,
  logout: () => void
}
```

### SocketContext
Manages WebSocket connection for real-time updates
```jsx
{
  socket: Socket instance,
  connected: boolean,
  videoProgress: { videoId, progress, status }
}
```

## 🎣 Custom Hooks

### useAuth()
Access authentication context
```javascript
const { user, login, register, logout, loading } = useAuth();
```

### useSocket()
Access WebSocket connection
```javascript
const { socket, connected, videoProgress } = useSocket();
```

### useVideoProgress()
Track video processing progress
```javascript
const { progress, status, error } = useVideoProgress(videoId);
```

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| Dev | `npm run dev` | Start development server with HMR |
| Build | `npm run build` | Create production-optimized build |
| Preview | `npm run preview` | Preview production build locally |
| Lint | `npm run lint` | Run ESLint code quality checks |

## ⚙️ Environment Configuration

### Vite Configuration (`vite.config.js`)
```javascript
server: {
  port: 5173,
  proxy: {
    "/api": "http://localhost:3000",    // API proxy
    "/socket.io": "http://localhost:3000" // WebSocket proxy
  }
}
```

### API Configuration (`utils/constants.js`)
Update the `API_BASE_URL` constant to point to your backend:
```javascript
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
```

## 🔐 Authentication Flow

1. User submits credentials on Login page
2. `AuthContext.login()` calls `auth.service.login()`
3. API returns JWT token and user data
4. Token stored in `localStorage`
5. Subsequent requests include token via interceptor
6. ProtectedRoute checks authentication before rendering

## 🔄 Real-time Updates

WebSocket integration provides:
- Live video processing progress
- User notifications
- Real-time video status updates

Socket events are handled through `SocketContext` and propagated to components via `useSocket()` hook.

## 🎯 Usage Examples

### Login & Authentication
```jsx
import { useAuth } from './hooks/useAuth';

function LoginComponent() {
  const { login, loading } = useAuth();
  
  const handleLogin = async (credentials) => {
    await login(credentials);
  };
}
```

### Fetch Videos
```jsx
import { useEffect, useState } from 'react';
import { videoService } from './services/video.service';

function VideoList() {
  const [videos, setVideos] = useState([]);
  
  useEffect(() => {
    videoService.getVideos().then(setVideos);
  }, []);
}
```

### Monitor Upload Progress
```jsx
import { useSocket } from './hooks/useSocket';

function VideoUpload() {
  const { socket, videoProgress } = useSocket();
  
  // Progress updates received via socket
}
```

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📝 Code Standards

- Follow ESLint configuration
- Use functional components with hooks
- Maintain component modularity
- Use Tailwind CSS for styling
- Keep services separated from components

## 🔗 Backend Integration

This frontend connects to the Puls Backend server. Ensure the backend is running:
- Default backend URL: `http://localhost:3000`
- API endpoint: `http://localhost:3000/api`
- WebSocket endpoint: `http://localhost:3000/socket.io`

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- Krishna (krishna7602)

## 📞 Support

For issues, questions, or suggestions, please open an issue on the GitHub repository.

---

**Last Updated**: January 2026
