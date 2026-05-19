const express = require("express");
const app = express();
const mysql = require('mysql2');
const cors = require("cors");

// Conexão com o seu banco escola02
const db = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "root", // Tem que estar idêntico!
    database: "escola02"
});
app.use(cors());
app.use(express.json());

// Rota de Cadastro
app.post("/register", (req, res) => {
    const { nome, idade } = req.body;
 
    let SQL = "INSERT INTO alunos(nome, idade) VALUES (?, ?)";
    
    db.query(SQL, [nome, idade], (err, result) => {
         if(err) {
             console.log(err);
             res.status(500).send("Erro ao cadastrar");
         } else {
             res.send("Cadastrado com sucesso!");
         }
    });
});

// Liga o servidor na porta 3001
app.listen(3001, () => {
    console.log("🚀 Servidor rodando na porta 3001!");
});