CREATE DATABASE IF NOT EXISTS gestao_professores CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE gestao_professores;

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS professores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150),
  departamento VARCHAR(120),
  telefone VARCHAR(30),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS compromissos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  professor_id INT NOT NULL,
  usuario_id INT NOT NULL,
  data_hora_inicio DATETIME NOT NULL,
  data_hora_fim DATETIME NOT NULL,
  tipo VARCHAR(80),
  titulo VARCHAR(255),
  descricao TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (professor_id) REFERENCES professores(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
);

-- dados de exemplo
INSERT INTO usuarios (nome,email,senha_hash) VALUES
('Professor Hiran','prof@unifametro.com','$2b$10$CwTycUXWue0Thq9StjUM0uJ8z1Gq3Qf3Y8bWv1k6Zz0Yl4E/0YbK');

INSERT INTO professores (nome,email,departamento,telefone) VALUES
('Dr. Carlos','carlos@uni.com','Matemática','(11)98888-1111'),
('Dra. Ana','ana@uni.com','Física','(11)97777-2222');

INSERT INTO compromissos (professor_id,usuario_id,data_hora_inicio,data_hora_fim,tipo,titulo,descricao) VALUES
(1,1,'2025-10-20 08:00:00','2025-10-20 10:00:00','Aula','Cálculo I','Aula regular');
