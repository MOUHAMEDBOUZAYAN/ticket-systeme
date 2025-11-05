import { createContext, useContext, useState, useEffect } from 'react'
import authService from '../services/authService'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      const savedUser = localStorage.getItem('user')
      const token = localStorage.getItem('token')
      
      if (savedUser && token) {
        try {
          const userData = JSON.parse(savedUser)
          setUser(userData)
        } catch (parseError) {
          console.error('Erreur lors du parsing des données utilisateur:', parseError)
          localStorage.removeItem('user')
          localStorage.removeItem('token')
        }
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'authentification:', error)
    } finally {
      setLoading(false)
    }
  }

  const login = async (credentials) => {
    try {
      setLoading(true)
      setError('')
      
      const response = await authService.login(credentials)
      
      if (response.success) {
        const { user: userData, token } = response.data
        setUser(userData)
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(userData))
        return { success: true, data: response.data }
      }
    } catch (err) {
      const errorMessage = err.response?.data?.errors 
        ? err.response.data.errors.join(', ')
        : err.response?.data?.message || 'Une erreur est survenue'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    try {
      setLoading(true)
      setError('')
      
      const response = await authService.register(userData)
      
      if (response.success) {
        const { user: newUser, token } = response.data
        setUser(newUser)
        localStorage.setItem('token', token)
        localStorage.setItem('user', JSON.stringify(newUser))
        return { success: true, data: response.data }
      }
    } catch (err) {
      const errorMessage = err.response?.data?.errors 
        ? err.response.data.errors.join(', ')
        : err.response?.data?.message || 'Une erreur est survenue'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setError('')
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const getProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return { success: false, error: 'Aucun token trouvé' }

      const response = await authService.getProfile(token)
      
      if (response.success) {
        setUser(response.data.user)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        return { success: true, data: response.data }
      }
    } catch (err) {
      if (err.response?.status === 401) {
        logout()
        return { success: false, error: 'Session expirée' }
      }
      return { success: false, error: err.response?.data?.message || 'Erreur lors de la récupération du profil' }
    }
  }

  const clearError = () => setError('')

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    getProfile,
    clearError,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider')
  }
  return context
}

export default AuthContext
