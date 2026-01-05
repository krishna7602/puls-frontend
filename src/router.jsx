import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import React from 'react';
import Upload from './pages/Upload';
import VideoDetail from './pages/VideoDetail';
import ProtectedRoute from './components/common/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    )
  },
  {
    path: '/upload',
    element: (
      <ProtectedRoute allowedRoles={['editor', 'admin']}>
        <Upload />
      </ProtectedRoute>
    )
  },
  {
    path: '/video/:id',
    element: (
      <ProtectedRoute>
        <VideoDetail />
      </ProtectedRoute>
    )
  }
]);