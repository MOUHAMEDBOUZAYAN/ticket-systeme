// Contrôleur des utilisateurs
const User = require('../models/User');

// Obtenir tous les utilisateurs (Admin seulement)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('username email role createdAt')
      .sort({ createdAt: -1 });

    const formattedUsers = users.map(user => ({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      created_at: user.createdAt
    }));

    res.json({
      success: true,
      data: formattedUsers
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Mettre à jour le rôle d'un utilisateur (Admin seulement)
const updateUserRole = async (req, res) => {
  try {
    const userId = req.params.id;
    const { role } = req.body;

    // Vérifier que le rôle est valide
    const validRoles = ['user', 'support', 'admin'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Rôle invalide. Rôles autorisés: user, support, admin'
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: { role } },
      { new: true, runValidators: true }
    ).select('username email role createdAt');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Rôle utilisateur mis à jour avec succès',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        created_at: user.createdAt
      }
    });

  } catch (error) {
    console.error('Erreur lors de la mise à jour du rôle:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Mettre à jour un utilisateur (Admin seulement)
const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const { username, email, role } = req.body;

    // Vérifier que le rôle est valide
    const validRoles = ['user', 'support', 'admin'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Rôle invalide. Rôles autorisés: user, support, admin'
      });
    }

    // Vérifier si l'email existe déjà pour un autre utilisateur
    const existingUserByEmail = await User.findOne({
      email,
      _id: { $ne: userId }
    });

    if (existingUserByEmail) {
      return res.status(400).json({
        success: false,
        message: 'Cet email est déjà utilisé par un autre utilisateur'
      });
    }

    // Vérifier si le nom d'utilisateur existe déjà pour un autre utilisateur
    const existingUserByUsername = await User.findOne({
      username,
      _id: { $ne: userId }
    });

    if (existingUserByUsername) {
      return res.status(400).json({
        success: false,
        message: 'Ce nom d\'utilisateur est déjà utilisé par un autre utilisateur'
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: { username, email, role } },
      { new: true, runValidators: true }
    ).select('username email role createdAt updatedAt');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Utilisateur mis à jour avec succès',
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        created_at: user.createdAt,
        updated_at: user.updatedAt
      }
    });

  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

// Supprimer un utilisateur (Admin seulement)
const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    // Empêcher l'auto-suppression
    if (userId === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Vous ne pouvez pas supprimer votre propre compte'
      });
    }

    const user = await User.findByIdAndDelete(userId)
      .select('username email');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Utilisateur supprimé avec succès'
    });

  } catch (error) {
    console.error('Erreur lors de la suppression de l\'utilisateur:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

module.exports = {
  getAllUsers,
  updateUserRole,
  updateUser,
  deleteUser
};
