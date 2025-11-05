import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

export const userService = {
  getUsers: async (token) => {
    const response = await axios.get(`${API_URL}/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  },

  updateUserRole: async (id, role, token) => {
    const response = await axios.put(`${API_URL}/users/${id}`, { role }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  },

  deleteUser: async (id, token) => {
    const response = await axios.delete(`${API_URL}/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  }
}

export default userService
