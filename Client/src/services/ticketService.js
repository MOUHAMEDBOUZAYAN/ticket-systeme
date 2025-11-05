import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

export const ticketService = {
  getTickets: async (token) => {
    const response = await axios.get(`${API_URL}/tickets`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  },

  createTicket: async (ticket, token) => {
    const response = await axios.post(`${API_URL}/tickets`, ticket, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  },

  updateTicket: async (id, ticket, token) => {
    const response = await axios.put(`${API_URL}/tickets/${id}`, ticket, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  },

  deleteTicket: async (id, token) => {
    const response = await axios.delete(`${API_URL}/tickets/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    return response.data
  }
}

export default ticketService
