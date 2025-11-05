const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'ticketing_system',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'Mouhamed12@',
});

pool.on('connect', () => {
  console.log('✅ Connecté à la base de données PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Erreur de connexion à la base de données:', err);
});

const testConnection = async () => {
  try {
    const client = await pool.connect();
    console.log('✅ Base de données PostgreSQL connectée avec succès!');
    console.log(`📊 Base de données: ${process.env.DB_NAME || 'ticketing_system'}`);
    console.log(`🏠 Host: ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 5432}`);
    client.release();
  } catch (err) {
    console.error('❌ Erreur de connexion à la base de données:', err.message);
    process.exit(1);
  }
};

testConnection();

module.exports = pool;