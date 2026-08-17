INSERT INTO users (email, password_hash, name, role) VALUES
('citizen@sunu.eco', '$2a$10$Q4Qk1tmQ7/oV4gqZ8SN.0uVbJYyOAK0H6H9lqD7Rv9M9P6n5dP1w6', 'Awa Diop', 'citizen'),
('agent@sunu.eco', '$2a$10$Q4Qk1tmQ7/oV4gqZ8SN.0uVbJYyOAK0H6H9lqD7Rv9M9P6n5dP1w6', 'Mamadou Niane', 'agent'),
('admin@sunu.eco', '$2a$10$Q4Qk1tmQ7/oV4gqZ8SN.0uVbJYyOAK0H6H9lqD7Rv9M9P6n5dP1w6', 'Seynabou Fall', 'admin');

INSERT INTO reports (citizen_id, title, description, category, location, latitude, longitude, status, priority) VALUES
(1, 'Bac à ordures saturé', 'Le bac public est plein près du marché.', 'Municipal waste', 'Plateau', 14.6937, -17.4441, 'in_progress', 4),
(1, 'Décharge sauvage', 'Accumulation de déchets plastiques', 'Illegal dumping', 'Guédiawaye', 14.718, -17.451, 'accepted', 5),
(2, 'Canal obstrué', 'Déchets dans la canalisation principale', 'Drainage blockage', 'Mbour', 14.421, -16.958, 'submitted', 3);

INSERT INTO missions (agent_id, title, zone, status, estimated_duration_min) VALUES
(2, 'Collecte route Plateau', 'Plateau', 'assigned', 90),
(2, 'Collecte déchets plastiques', 'Mbour', 'in_progress', 75);

INSERT INTO notifications (user_id, title, message, is_read) VALUES
(1, 'Signalement reçu', 'Votre demande a bien été enregistrée.', false),
(2, 'Nouvelle mission', 'Une tournée a été attribuée à votre zone.', false),
(3, 'Alerte hebdomadaire', 'Les zones prioritaires restent sous surveillance.', true);
