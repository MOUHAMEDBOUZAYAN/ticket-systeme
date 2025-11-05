// Contrôleur des tickets
const Ticket = require('../models/Ticket');
const User = require('../models/User');

// Créer un nouveau ticket
const createTicket = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user.id;

    // Vérifier que le titre est fourni
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Le titre est obligatoire'
      });
    }

    // Créer le ticket
    const ticket = await Ticket.create({
      title: title.trim(),
      description: description?.trim() || '',
      user_id: userId
    });

    // Populate pour obtenir les informations de l'utilisateur
    await ticket.populate('user_id', 'username email');

    res.status(201).json({
      success: true,
      message: 'Ticket créé avec succès',
      data: {
        id: ticket._id,
        title: ticket.title,
        description: ticket.description,
        status: ticket.status,
        user_id: ticket.user_id._id,
        username: ticket.user_id.username,
        email: ticket.user_id.email,
        created_at: ticket.createdAt,
        updated_at: ticket.updatedAt
      }
    });

  } catch (error) {
    console.error('Erreur lors de la création du ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Obtenir tous les tickets (selon le rôle)
const getTickets = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let query = {};

    // User ne voit que ses propres tickets
    if (userRole === 'user') {
      query.user_id = userId;
    }
    // Admin et Support voient tous les tickets

    const tickets = await Ticket.find(query)
      .populate('user_id', 'username email')
      .sort({ createdAt: -1 });

    const formattedTickets = tickets.map(ticket => ({
      id: ticket._id,
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      user_id: ticket.user_id._id,
      username: ticket.user_id.username,
      email: ticket.user_id.email,
      created_at: ticket.createdAt,
      updated_at: ticket.updatedAt
    }));

    res.json({
      success: true,
      data: formattedTickets
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des tickets:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Obtenir un ticket par ID
const getTicketById = async (req, res) => {
  try {
    const ticketId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    const ticket = await Ticket.findById(ticketId)
      .populate('user_id', 'username email');

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket non trouvé'
      });
    }

    // Vérifier les permissions
    if (userRole === 'user' && ticket.user_id._id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé'
      });
    }

    res.json({
      success: true,
      data: {
        id: ticket._id,
        title: ticket.title,
        description: ticket.description,
        status: ticket.status,
        user_id: ticket.user_id._id,
        username: ticket.user_id.username,
        email: ticket.user_id.email,
        created_at: ticket.createdAt,
        updated_at: ticket.updatedAt
      }
    });

  } catch (error) {
    console.error('Erreur lors de la récupération du ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Mettre à jour un ticket
const updateTicket = async (req, res) => {
  try {
    const ticketId = req.params.id;
    const { title, description, status } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;

    // Vérifier que le ticket existe
    const ticket = await Ticket.findById(ticketId);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket non trouvé'
      });
    }

    // Vérifier les permissions
    if (userRole === 'user' && ticket.user_id.toString() !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé'
      });
    }

    // Les utilisateurs normaux ne peuvent pas changer le statut
    if (userRole === 'user' && status && status !== ticket.status) {
      return res.status(403).json({
        success: false,
        message: 'Vous ne pouvez pas modifier le statut du ticket'
      });
    }

    // Construire l'objet de mise à jour
    const updates = {};
    if (title !== undefined) {
      updates.title = title.trim();
    }
    if (description !== undefined) {
      updates.description = description.trim();
    }
    if (status !== undefined && (userRole === 'support' || userRole === 'admin')) {
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Aucune donnée à mettre à jour'
      });
    }

    // Mettre à jour le ticket
    const updatedTicket = await Ticket.findByIdAndUpdate(
      ticketId,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('user_id', 'username email');

    res.json({
      success: true,
      message: 'Ticket mis à jour avec succès',
      data: {
        id: updatedTicket._id,
        title: updatedTicket.title,
        description: updatedTicket.description,
        status: updatedTicket.status,
        user_id: updatedTicket.user_id._id,
        username: updatedTicket.user_id.username,
        email: updatedTicket.user_id.email,
        created_at: updatedTicket.createdAt,
        updated_at: updatedTicket.updatedAt
      }
    });

  } catch (error) {
    console.error('Erreur lors de la mise à jour du ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Supprimer un ticket (Admin seulement)
const deleteTicket = async (req, res) => {
  try {
    const ticketId = req.params.id;

    const ticket = await Ticket.findByIdAndDelete(ticketId);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Ticket supprimé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la suppression du ticket:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket
};
