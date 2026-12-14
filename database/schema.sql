SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS sistem_auto
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sistem_auto;

DROP TABLE IF EXISTS interventii;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE interventii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  gata BOOLEAN NOT NULL DEFAULT FALSE,
  prioritate ENUM('mica', 'medie', 'mare') NOT NULL DEFAULT 'medie',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interventii_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_interventii_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_interventii_user (user_id)
);

INSERT INTO categorii (nume) VALUES
  ('Mentenanță'),
  ('Reparație'),
  ('Modificare'),
  ('Tuning');

INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@sistemauto.local', 'not-set-until-s11');

INSERT INTO interventii (user_id, categorie_id, titlu, gata, prioritate) VALUES
  (1, 1, 'Schimb filtru aer și ulei', FALSE, 'mare'),
  (1, 2, 'Înlocuire plăcuțe frână', TRUE, 'medie'),
  (1, 3, 'Instalare suspensie sport', FALSE, 'mica'),
  (1, NULL, 'Verificare generală înainte de drum', FALSE, 'medie');