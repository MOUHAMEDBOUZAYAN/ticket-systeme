// Routes de gestion des tickets
const express = require('express');
const router = express.Router();
const { 
  createTicket, 
  getTickets, 
  getTicketById, 
  updateTicket, 
  deleteTicket 
} = require('../controllers/ticketController');
const { authenticateToken, authorize } = require('../middleware/auth');
const { validateCreateTicket, validateUpdateTicket } = require('../middleware/validation');

// Toutes les routes nécessitent une authentification
router.use(authenticateToken);

// GET /api/tickets - Obtenir tous les tickets
router.get('/', getTickets);

// POST /api/tickets - Créer un nouveau ticket
router.post('/', validateCreateTicket, createTicket);

// GET /api/tickets/:id - Obtenir un ticket par ID
router.get('/:id', getTicketById);

// PUT /api/tickets/:id - Mettre à jour un ticket
router.put('/:id', validateUpdateTicket, updateTicket);

// DELETE /api/tickets/:id - Supprimer un ticket (Admin seulement)
router.delete('/:id', authorize('admin'), deleteTicket);

module.exports = router;
