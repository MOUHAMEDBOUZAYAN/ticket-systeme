export const API_URL = 'http://localhost:5000/api'

export const ROLES = {
  USER: 'user',
  SUPPORT: 'support',
  ADMIN: 'admin'
}

export const TICKET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'in-progress',
  RESOLVED: 'resolved',
  CLOSED: 'closed'
}

export const STATUS_COLORS = {
  open: 'bg-green-100 text-green-800',
  'in-progress': 'bg-yellow-100 text-yellow-800',
  resolved: 'bg-blue-100 text-blue-800',
  closed: 'bg-gray-100 text-gray-800'
}

export const ROLE_COLORS = {
  user: 'bg-green-100 text-green-800',
  support: 'bg-blue-100 text-blue-800',
  admin: 'bg-red-100 text-red-800'
}