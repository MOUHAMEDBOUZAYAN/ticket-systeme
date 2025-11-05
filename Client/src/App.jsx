import { useState } from 'react'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'

function AppContent() {
  const { user, loading } = useAuth()
  const [currentPage, setCurrentPage] = useState('login')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-600">Chargement...</div>
        </div>
      </div>
    )
  }

  if (!user) {
    if (currentPage === 'register') {
      return <Register onBack={() => setCurrentPage('login')} />
    }
    return <Login onRegister={() => setCurrentPage('register')} />
  }

  if (currentPage === 'users') {
    return <Users onBack={() => setCurrentPage('dashboard')} />
  }

  return <Dashboard onNavigateToUsers={() => setCurrentPage('users')} />
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App