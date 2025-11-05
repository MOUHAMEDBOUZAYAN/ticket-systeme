// Routes de gestion des utilisateurs
const express = require('express');
const router = express.Router();
const { getAllUsers, updateUserRole, updateUser, deleteUser } = require('../controllers/userController');
const { authenticateToken, authorize } = require('../middleware/auth');
const { validateUpdateUserRole, validateUpdateUser } = require('../middleware/validation');

// Toutes les routes nécessitent une authentification et des droits admin
router.use(authenticateToken);
router.use(authorize('admin'));

// GET /api/users - Obtenir tous les utilisateurs
router.get('/', getAllUsers);

// PUT /api/users/:id - Mettre à jour le rôle d'un utilisateur
router.put('/:id/role', validateUpdateUserRole, updateUserRole);

// PUT /api/users/:id - Mettre à jour un utilisateur complet
router.put('/:id', validateUpdateUser, updateUser);

// DELETE /api/users/:id - Supprimer un utilisateur
router.delete('/:id', deleteUser);

module.exports = router;
