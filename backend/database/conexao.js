const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'socorrofome'
});

conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar no banco');
    } else {
        console.log('Banco conectado');
    }
});

module.exports = conexao;
