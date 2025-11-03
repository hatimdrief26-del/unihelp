-- Create students table with all required fields
CREATE TABLE IF NOT EXISTS students (
  cne VARCHAR(20) PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  cni VARCHAR(20) NOT NULL UNIQUE,
  filiere VARCHAR(100) NOT NULL,
  adresse VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  two_fa_enabled BOOLEAN DEFAULT FALSE,
  two_fa_secret VARCHAR(255),
  role VARCHAR(50) DEFAULT 'etudiant',
  status VARCHAR(50) DEFAULT 'active'
);

-- Create announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cne VARCHAR(20) NOT NULL,
  titre VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  type VARCHAR(50) NOT NULL,
  category VARCHAR(100),
  date_pub TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'active',
  FOREIGN KEY (cne) REFERENCES students(cne) ON DELETE CASCADE
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_cne VARCHAR(20) NOT NULL,
  receiver_cne VARCHAR(20) NOT NULL,
  contenu TEXT NOT NULL,
  date_envoi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (sender_cne) REFERENCES students(cne) ON DELETE CASCADE,
  FOREIGN KEY (receiver_cne) REFERENCES students(cne) ON DELETE CASCADE
);

-- Create index for faster queries
CREATE INDEX idx_announcements_cne ON announcements(cne);
CREATE INDEX idx_messages_sender ON messages(sender_cne);
CREATE INDEX idx_messages_receiver ON messages(receiver_cne);
