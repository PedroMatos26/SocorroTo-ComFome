CREATE DATABASE socorrofome;

USE socorrofome;

CREATE TABLE receitas (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100),
    descricao TEXT,
    imagem TEXT
);
