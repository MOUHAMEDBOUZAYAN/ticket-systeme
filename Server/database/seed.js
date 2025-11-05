require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Ticket = require('../models/Ticket');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 
      `mongodb://${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 27017}/${process.env.DB_NAME || 'ticketing_system'}`;

    await mongoose.connect(mongoURI);
    console.log('✅ Connecté à MongoDB pour le seed');
  } catch (error) {
    console.error('❌ Erreur de connexion:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Nettoyer la base de données (optionnel)
    await User.deleteMany({});
    await Ticket.deleteMany({});
    console.log('🗑️  Base de données nettoyée');

    // Créer le hash du mot de passe (password: "password")
    const hashedPassword = await bcrypt.hash('password', 10);

    // Créer les utilisateurs
    const users = await User.insertMany([
      {
        username: 'john_doe',
        email: 'john@example.com',
        password: hashedPassword,
        role: 'user'
      },
      {
        username: 'jane_smith',
        email: 'jane@example.com',
        password: hashedPassword,
        role: 'user'
      },
      {
        username: 'support_agent',
        email: 'support@ticketing.com',
        password: hashedPassword,
        role: 'support'
      },
      {
        username: 'admin',
        email: 'admin@ticketing.com',
        password: hashedPassword,
        role: 'admin'
      }
    ]);

    console.log(`✅ ${users.length} utilisateurs créés`);

    // Créer les tickets
    const tickets = await Ticket.insertMany([
      {
        title: 'Problème de connexion',
        description: 'Je ne peux pas me connecter à mon compte depuis hier',
        status: 'open',
        user_id: users[0]._id
      },
      {
        title: 'Demande de fonctionnalité',
        description: 'Serait-il possible d\'ajouter une fonction de recherche avancée ?',
        status: 'in-progress',
        user_id: users[1]._id
      },
      {
        title: 'Bug dans l\'interface',
        description: 'Le bouton de soumission ne fonctionne pas sur mobile',
        status: 'resolved',
        user_id: users[0]._id
      },
      {
        title: 'Question sur les permissions',
        description: 'Comment puis-je modifier les permissions de mon équipe ?',
        status: 'open',
        user_id: users[1]._id
      },
      {
        title: 'Problème de performance',
        description: 'L\'application est très lente lors du chargement des données',
        status: 'closed',
        user_id: users[0]._id
      }
    ]);

    console.log(`✅ ${tickets.length} tickets créés`);
    console.log('✅ Seed terminé avec succès!');
    console.log('\n📝 Comptes de test créés:');
    console.log('   - Email: john@example.com, Password: password, Role: user');
    console.log('   - Email: jane@example.com, Password: password, Role: user');
    console.log('   - Email: support@ticketing.com, Password: password, Role: support');
    console.log('   - Email: admin@ticketing.com, Password: password, Role: admin');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seed:', error);
    process.exit(1);
  }
};

seedDatabase();

