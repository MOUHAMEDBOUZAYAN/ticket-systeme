const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 
      `mongodb://${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 27017}/${process.env.DB_NAME || 'ticketing_system'}`;

    console.log(`🔄 Tentative de connexion à MongoDB: ${mongoURI.replace(/\/\/.*@/, '//***:***@')}`);

    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout après 5s au lieu de 30s
      socketTimeoutMS: 45000, // Fermer les sockets après 45s d'inactivité
    });

    console.log('✅ Connecté à la base de données MongoDB');
    console.log(`📊 Base de données: ${process.env.DB_NAME || 'ticketing_system'}`);
    console.log(`🏠 Host: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 27017}`);
  } catch (err) {
    console.error('❌ Erreur de connexion à la base de données:', err.message);
    console.error('💡 Vérifiez que MongoDB est en cours d\'exécution sur le port 27017');
    process.exit(1);
  }
};

mongoose.connection.on('connected', () => {
  console.log('✅ Base de données MongoDB connectée avec succès!');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Erreur de connexion à la base de données:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ Base de données MongoDB déconnectée');
});

module.exports = connectDB;
