import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

export const authService = {
  login: async (credentials) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials)
    return response.data
  },

  register: async (userData) => {
    const response = await axios.post(`${API_URL}/auth/register`, userData)
    return response.data
  },

  getProfile: async (token) => {
    const response = await axios.get(`${API_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  }
}

export default authService
