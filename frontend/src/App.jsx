/**
 * Main App Component
 * 
 * Sets up routing and authentication context for the PDF annotator application
 */

import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import Library from './pages/Library'
import Viewer from './pages/Viewer'
import PrivateRoute from './components/PrivateRoute'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/library" element={
              <PrivateRoute>
                <Library />
              </PrivateRoute>
            } />
            <Route path="/view/:uuid" element={
              <PrivateRoute>
                <Viewer />
              </PrivateRoute>
            } />
            <Route path="/" element={<Navigate to="/library" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
