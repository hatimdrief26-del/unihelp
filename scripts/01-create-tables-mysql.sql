-- Create Students table
CREATE TABLE IF NOT EXISTS students (
  cne VARCHAR(50) PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  cni VARCHAR(50) UNIQUE NOT NULL,
  filiere VARCHAR(100) NOT NULL,
  adresse VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  two_fa_enabled BOOLEAN DEFAULT FALSE,
  two_fa_secret VARCHAR(255),
  role VARCHAR(50) DEFAULT 'etudiant',
  status VARCHAR(50) DEFAULT 'active',
  INDEX idx_email (email),
  INDEX idx_cni (cni)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id VARCHAR(36) PRIMARY KEY,
  cne VARCHAR(50) NOT NULL,
  titre VARCHAR(255) NOT NULL,
  description LONGTEXT NOT NULL,
  type VARCHAR(50) NOT NULL,
  category VARCHAR(100),
  date_pub TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'active',
  FOREIGN KEY (cne) REFERENCES students(cne) ON DELETE CASCADE,
  INDEX idx_cne (cne),
  INDEX idx_type (type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create Messages table
CREATE TABLE IF NOT EXISTS messages (
  id VARCHAR(36) PRIMARY KEY,
  sender_cne VARCHAR(50) NOT NULL,
  receiver_cne VARCHAR(50) NOT NULL,
  contenu LONGTEXT NOT NULL,
  date_envoi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  read BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (sender_cne) REFERENCES students(cne) ON DELETE CASCADE,
  FOREIGN KEY (receiver_cne) REFERENCES students(cne) ON DELETE CASCADE,
  INDEX idx_sender_cne (sender_cne),
  INDEX idx_receiver_cne (receiver_cne)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
