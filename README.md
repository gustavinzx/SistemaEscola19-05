# SistemaEscola - Cadastro de Alunos

Este é um projeto full-stack completo de um sistema de cadastro de alunos, desenvolvido para consolidar conceitos práticos de engenharia de software e integração de sistemas.

O projeto é estruturado em arquitetura cliente-servidor, contendo um front-end em React, um back-end em Node.js (Express) e persistência utilizando o MySQL.

---

## 🚀 Tecnologias Utilizadas

- Front-end: React.js, Axios, Bootstrap
- Back-end: Node.js, Express, MySQL2, Nodemon
- Banco de Dados: MySQL

---

## 📂 Estrutura do Projeto

- /client - Código-fonte do Front-end (React)
- /server - Código-fonte do Back-end (Node.js)

---

## 🗄️ Modelagem do Banco de Dados

O banco de dados utilizado é o MySQL. Para o sistema funcionar, crie o banco e a tabela abaixo no seu MySQL Workbench:

CREATE DATABASE escola02;
USE escola02;

CREATE TABLE alunos (
id INT AUTO_INCREMENT PRIMARY KEY,
nome VARCHAR(255) NOT NULL,
idade INT NOT NULL
);

---

## ⚙️ Como Executar o Projeto Localmente

1. Certifique-se de ter o Node.js e o MySQL instalados na sua máquina.
2. Abra o terminal na pasta "server", rode "npm install" e depois "npm run dev".
3. Abra outro terminal na pasta "client", rode "npm install" e depois "npm start".
