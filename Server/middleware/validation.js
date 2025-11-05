// Middleware de validation des données
const Joi = require('joi');

// Validation pour l'inscription
const validateRegister = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string()
      .min(3)
      .max(30)
      .required()
      .messages({
        'string.min': 'Le nom d\'utilisateur doit contenir au moins 3 caractères',
        'string.max': 'Le nom d\'utilisateur ne peut pas dépasser 30 caractères',
        'any.required': 'Le nom d\'utilisateur est obligatoire'
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Veuillez fournir une adresse email valide',
        'any.required': 'L\'email est obligatoire'
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
        'any.required': 'Le mot de passe est obligatoire'
      })
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: error.details.map(detail => detail.message)
    });
  }

  next();
};

// Validation pour la connexion
const validateLogin = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'Veuillez fournir une adresse email valide',
        'any.required': 'L\'email est obligatoire'
      }),
    password: Joi.string()
      .required()
      .messages({
        'any.required': 'Le mot de passe est obligatoire'
      })
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: error.details.map(detail => detail.message)
    });
  }

  next();
};

// Validation pour la création de ticket
const validateCreateTicket = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string()
      .min(1)
      .max(200)
      .required()
      .messages({
        'string.min': 'Le titre ne peut pas être vide',
        'string.max': 'Le titre ne peut pas dépasser 200 caractères',
        'any.required': 'Le titre est obligatoire'
      }),
    description: Joi.string()
      .max(1000)
      .optional()
      .allow('')
      .messages({
        'string.max': 'La description ne peut pas dépasser 1000 caractères'
      })
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: error.details.map(detail => detail.message)
    });
  }

  next();
};

// Validation pour la mise à jour de ticket
const validateUpdateTicket = (req, res, next) => {
  const schema = Joi.object({
    title: Joi.string()
      .min(1)
      .max(200)
      .optional()
      .messages({
        'string.min': 'Le titre ne peut pas être vide',
        'string.max': 'Le titre ne peut pas dépasser 200 caractères'
      }),
    description: Joi.string()
      .max(1000)
      .optional()
      .allow('')
      .messages({
        'string.max': 'La description ne peut pas dépasser 1000 caractères'
      }),
    status: Joi.string()
      .valid('open', 'in-progress', 'resolved', 'closed')
      .optional()
      .messages({
        'any.only': 'Le statut doit être: open, in-progress, resolved, ou closed'
      })
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: error.details.map(detail => detail.message)
    });
  }

  next();
};

// Validation pour la mise à jour du rôle utilisateur
const validateUpdateUserRole = (req, res, next) => {
  const schema = Joi.object({
    role: Joi.string()
      .valid('user', 'support', 'admin')
      .required()
      .messages({
        'any.only': 'Le rôle doit être: user, support, ou admin',
        'any.required': 'Le rôle est obligatoire'
      })
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: error.details.map(detail => detail.message)
    });
  }

  next();
};

// Validation pour la mise à jour complète d'un utilisateur
const validateUpdateUser = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string()
      .min(3)
      .max(50)
      .required()
      .messages({
        'string.min': 'Le nom d\'utilisateur doit contenir au moins 3 caractères',
        'string.max': 'Le nom d\'utilisateur ne peut pas dépasser 50 caractères',
        'any.required': 'Le nom d\'utilisateur est obligatoire'
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.email': 'L\'adresse email doit être valide',
        'any.required': 'L\'adresse email est obligatoire'
      }),
    role: Joi.string()
      .valid('user', 'support', 'admin')
      .required()
      .messages({
        'any.only': 'Le rôle doit être user, support ou admin',
        'any.required': 'Le rôle est obligatoire'
      })
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: error.details.map(detail => detail.message)
    });
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateCreateTicket,
  validateUpdateTicket,
  validateUpdateUserRole,
  validateUpdateUser
};
