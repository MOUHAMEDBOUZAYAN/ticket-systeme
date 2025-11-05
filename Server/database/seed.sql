-- Script de données de test pour le système de tickets
\c ticketing_system;

-- Insertion d'utilisateurs de test
INSERT INTO users (username, email, password, role) VALUES 
('john_doe', 'john@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('jane_smith', 'jane@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('support_agent', 'support@ticketing.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'support'),
('admin_user', 'admin@ticketing.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Insertion de tickets de test
INSERT INTO tickets (title, description, status, user_id) VALUES 
('Problème de connexion', 'Je ne peux pas me connecter à mon compte depuis hier', 'open', 1),
('Demande de fonctionnalité', 'Serait-il possible d''ajouter une fonction de recherche avancée ?', 'in-progress', 2),
('Bug dans l''interface', 'Le bouton de soumission ne fonctionne pas sur mobile', 'resolved', 1),
('Question sur les permissions', 'Comment puis-je modifier les permissions de mon équipe ?', 'open', 2),
('Problème de performance', 'L''application est très lente lors du chargement des données', 'closed', 1);

-- Pas de commentaires dans cette version simplifiée
