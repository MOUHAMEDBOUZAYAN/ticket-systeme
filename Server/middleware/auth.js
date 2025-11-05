const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token d\'accès requis' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await User.findById(decoded.userId).select('username email role');

    if (!user) {
      return res.status(401).json({ message: 'Utilisateur non trouvé' });
    }

    req.user = {
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      role: user.role
    };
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
        const Ticket = require('../models/Ticket');
        const ticket = await Ticket.findById(resourceId);

        if (!ticket) {
          return res.status(404).json({ message: 'Ticket non trouvé' });
        }

        if (ticket.user_id.toString() !== userId && !['support', 'admin'].includes(req.user.role)) {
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
