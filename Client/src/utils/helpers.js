export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fr-FR')
}

export const formatDateTime = (dateString) => {
  return new Date(dateString).toLocaleString('fr-FR')
}

export const getInitials = (name) => {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
}

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}