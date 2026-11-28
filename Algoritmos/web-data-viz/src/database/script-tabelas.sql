CREATE DATABASE castlevaniaCollection;
USE castlevaniaCollection;


CREATE TABLE jogo (
idJogo INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(100) NOT NULL UNIQUE,
plataforma VARCHAR(45) NOT NULL
);

CREATE TABLE personagem (
idPersonagem INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(45) NOT NULL,
imagem VARCHAR(300) NOT NULL,
fkJogo INT NOT NULL UNIQUE,
FOREIGN KEY (fkJogo) REFERENCES jogo(idJogo)
);

CREATE TABLE usuario (
idUsuario INT PRIMARY KEY AUTO_INCREMENT,
nickname VARCHAR(100) NOT NULL UNIQUE,
email VARCHAR(300) NOT NULL UNIQUE,
senha VARCHAR(300) NOT NULL,
fkPersonagem INT NOT NULL,
FOREIGN KEY (fkPersonagem) REFERENCES personagem(idPersonagem)
);

CREATE TABLE favorito (
fkUsuario INT NOT NULL,
fkJogo INT NOT NULL,
PRIMARY KEY (fkUsuario, fkJogo),
FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario),
FOREIGN KEY (fkJogo) REFERENCES jogo(idJogo)
);


CREATE TABLE resultadoQuiz (
idResultado INT PRIMARY KEY AUTO_INCREMENT,
acertos INT NOT NULL,
dtTentativa DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
fkUsuario INT NOT NULL,
CONSTRAINT chkAcertos CHECK (acertos >= 0 AND acertos <= 4),
FOREIGN KEY (fkUsuario) REFERENCES usuario(idUsuario)
);

INSERT INTO jogo (nome, plataforma) VALUES
('Symphony of the Night', 'PlayStation 1'),
('Circle of the Moon', 'Game Boy Advance'),
('Harmony of Dissonance', 'Game Boy Advance'),
('Aria of Sorrow', 'Game Boy Advance');

INSERT INTO personagem (nome, imagem, fkJogo) VALUES
('Alucard', 'imagens/alucard.png', 1),
('Nathan Graves', 'imagens/nathan.png', 2),
('Juste Belmont', 'imagens/juste.png', 3),
('Soma Cruz', 'imagens/soma.png', 4);
