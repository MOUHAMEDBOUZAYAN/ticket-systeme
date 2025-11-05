const jwt = require('jsonwebtoken');
const pool = require('../config/database');

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token d\'accès requis' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const result = await pool.query(
      'SELECT id, username, email, role FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }

    req.user = result.rows[0];
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token invalide' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentification requise' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: 'Accès refusé. Rôle requis: ' + roles.join(' ou ') 
      });
    }

    next();
  };
};

const checkResourceAccess = (resourceType) => {
  return async (req, res, next) => {
    const userId = req.user.id;
    const resourceId = req.params.id;

    try {
      if (resourceType === 'ticket') {
        const result = await pool.query(
          'SELECT user_id FROM tickets WHERE id = $1',
          [resourceId]
        );

        if (result.rows.length === 0) {
          return res.status(404).json({ message: 'Ticket non trouvé' });
        }

        const ticket = result.rows[0];
        
        if (ticket.user_id !== userId && !['support', 'admin'].includes(req.user.role)) {
          return res.status(403).json({ message: 'Accès refusé à ce ticket' });
        }
      }

      next();
    } catch (error) {
      console.error('Erreur lors de la vérification d\'accès:', error);
      res.status(500).json({ message: 'Erreur serveur' });
    }
  };
};

module.exports = {
  authenticateToken,
  authorize,
  checkResourceAccess
};