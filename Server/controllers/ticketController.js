// Contrôleur des tickets
const pool = require('../config/database');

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
    const result = await pool.query(
      'INSERT INTO tickets (title, description, user_id) VALUES ($1, $2, $3) RETURNING *',
      [title.trim(), description?.trim() || '', userId]
    );

    res.status(201).json({
      success: true,
      message: 'Ticket créé avec succès',
      data: result.rows[0]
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

    let query;
    let params;

    if (userRole === 'admin' || userRole === 'support') {
      // Admin et Support voient tous les tickets
      query = `
        SELECT t.*, u.username, u.email 
        FROM tickets t 
        JOIN users u ON t.user_id = u.id 
        ORDER BY t.created_at DESC
      `;
      params = [];
    } else {
      // User ne voit que ses propres tickets
      query = `
        SELECT t.*, u.username, u.email 
        FROM tickets t 
        JOIN users u ON t.user_id = u.id 
        WHERE t.user_id = $1 
        ORDER BY t.created_at DESC
      `;
      params = [userId];
    }

    const result = await pool.query(query, params);

    res.json({
      success: true,
      data: result.rows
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

    let query;
    let params;

    if (userRole === 'admin' || userRole === 'support') {
      // Admin et Support peuvent voir tous les tickets
      query = `
        SELECT t.*, u.username, u.email 
        FROM tickets t 
        JOIN users u ON t.user_id = u.id 
        WHERE t.id = $1
      `;
      params = [ticketId];
    } else {
      // User ne peut voir que ses propres tickets
      query = `
        SELECT t.*, u.username, u.email 
        FROM tickets t 
        JOIN users u ON t.user_id = u.id 
        WHERE t.id = $1 AND t.user_id = $2
      `;
      params = [ticketId, userId];
    }

    const result = await pool.query(query, params);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ticket non trouvé'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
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

    // Vérifier que le ticket existe et que l'utilisateur y a accès
    const ticketResult = await pool.query(
      'SELECT * FROM tickets WHERE id = $1',
      [ticketId]
    );

    if (ticketResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Ticket non trouvé'
      });
    }

    const ticket = ticketResult.rows[0];

    // Vérifier les permissions
    if (userRole === 'user' && ticket.user_id !== userId) {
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

    // Construire la requête de mise à jour
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (title !== undefined) {
      updates.push(`title = $${paramCount++}`);
      values.push(title.trim());
    }

    if (description !== undefined) {
      updates.push(`description = $${paramCount++}`);
      values.push(description.trim());
    }

    if (status !== undefined && (userRole === 'support' || userRole === 'admin')) {
      updates.push(`status = $${paramCount++}`);
      values.push(status);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Aucune donnée à mettre à jour'
      });
    }

    values.push(ticketId);

    const query = `
      UPDATE tickets 
      SET ${updates.join(', ')}, updated_at = CURRENT_TIMESTAMP 
      WHERE id = $${paramCount} 
      RETURNING *
    `;

    const result = await pool.query(query, values);

    res.json({
      success: true,
      message: 'Ticket mis à jour avec succès',
      data: result.rows[0]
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

    const result = await pool.query(
      'DELETE FROM tickets WHERE id = $1 RETURNING *',
      [ticketId]
    );

    if (result.rows.length === 0) {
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
