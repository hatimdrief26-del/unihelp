-- ============================================================
-- UniHelp Database Schema for MySQL/PostgreSQL
-- This is what the in-memory database looks like as SQL
-- ============================================================

-- USERS TABLE
CREATE TABLE users (
    id VARCHAR(20) PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('etudiant', 'admin') DEFAULT 'etudiant',
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    two_fa_enabled BOOLEAN DEFAULT FALSE,
    two_fa_secret VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- ANNOUNCEMENTS TABLE
CREATE TABLE announcements (
    id VARCHAR(20) PRIMARY KEY,
    user_id VARCHAR(20) NOT NULL,
    titre VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    type ENUM('offre', 'demande') NOT NULL,
    category VARCHAR(100),
    date_pub TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_type (type),
    INDEX idx_category (category),
    INDEX idx_status (status),
    FULLTEXT INDEX ft_search (titre, description)
);

-- MESSAGES TABLE
CREATE TABLE messages (
    id VARCHAR(20) PRIMARY KEY,
    sender_id VARCHAR(20) NOT NULL,
    receiver_id VARCHAR(20) NOT NULL,
    contenu TEXT NOT NULL,
    date_envoi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_sender (sender_id),
    INDEX idx_receiver (receiver_id),
    INDEX idx_conversation (sender_id, receiver_id)
);

-- ============================================================
-- SAMPLE DATA (Demo Accounts)
-- ============================================================

-- Admin User
INSERT INTO users (id, nom, email, password_hash, role, date_inscription)
VALUES (
    'admin123',
    'Admin User',
    'admin@university.edu',
    'a9993b3f4611408662dbe1865ca27e1ca69b0d92b37382eb902e57872fa7caed',
    'admin',
    NOW()
);

-- Student 1
INSERT INTO users (id, nom, email, password_hash, role, date_inscription)
VALUES (
    'student1',
    'Alice Johnson',
    'alice@university.edu',
    '5e884898da28047151d0e56f8dc629507f51d8a68a8c5b6f2e9c1b8f4d0e6c5a',
    'etudiant',
    DATE_SUB(NOW(), INTERVAL 7 DAY)
);

-- Student 2
INSERT INTO users (id, nom, email, password_hash, role, date_inscription)
VALUES (
    'student2',
    'Bob Smith',
    'bob@university.edu',
    '5e884898da28047151d0e56f8dc629507f51d8a68a8c5b6f2e9c1b8f4d0e6c5a',
    'etudiant',
    DATE_SUB(NOW(), INTERVAL 5 DAY)
);

-- Student 3
INSERT INTO users (id, nom, email, password_hash, role, date_inscription)
VALUES (
    'student3',
    'Carol White',
    'carol@university.edu',
    '5e884898da28047151d0e56f8dc629507f51d8a68a8c5b6f2e9c1b8f4d0e6c5a',
    'etudiant',
    DATE_SUB(NOW(), INTERVAL 3 DAY)
);

-- Sample Announcements
INSERT INTO announcements (id, user_id, titre, description, type, category, date_pub, status)
VALUES 
    ('ann1', 'student1', 'Physics Tutoring Available', 'I am offering physics tutoring...', 'offre', 'Tutoring', NOW(), 'active'),
    ('ann2', 'student2', 'Organic Chemistry Textbook', 'Selling my Organic Chemistry textbook...', 'offre', 'Textbooks', NOW(), 'active'),
    ('ann3', 'student3', 'Looking for Housing', 'I am looking for shared housing...', 'demande', 'Housing', NOW(), 'active');

-- ============================================================
-- USEFUL QUERIES
-- ============================================================

-- Get all offers
SELECT * FROM announcements WHERE type = 'offre' ORDER BY date_pub DESC;

-- Get all needs
SELECT * FROM announcements WHERE type = 'demande' ORDER BY date_pub DESC;

-- Get user announcements
SELECT * FROM announcements WHERE user_id = 'student1' ORDER BY date_pub DESC;

-- Get conversation between two users
SELECT * FROM messages 
WHERE (sender_id = 'student1' AND receiver_id = 'student2')
   OR (sender_id = 'student2' AND receiver_id = 'student1')
ORDER BY date_envoi DESC;

-- Get all messages received by user
SELECT m.*, u.nom as sender_name 
FROM messages m
JOIN users u ON m.sender_id = u.id
WHERE m.receiver_id = 'student1'
ORDER BY m.date_envoi DESC;

-- Count announcements by category
SELECT category, COUNT(*) as count FROM announcements GROUP BY category;

-- Search announcements (full-text search)
SELECT * FROM announcements 
WHERE MATCH (titre, description) AGAINST ('tutoring' IN BOOLEAN MODE);

-- Get active announcements by user
SELECT * FROM announcements 
WHERE user_id = 'student1' AND status = 'active'
ORDER BY date_pub DESC;

-- ============================================================
-- MIGRATION NOTES
-- ============================================================

-- To migrate from in-memory to MySQL:
-- 1. Create these tables in your MySQL database
-- 2. Update lib/db.ts to use mysql2/promise
-- 3. Replace Map operations with SQL queries
-- 4. Update environment variables (.env.local)
-- 5. Run migrations
