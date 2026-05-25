const express = require('express');
const cors = require('cors');

const receitasRoutes = require('./routes/receitas');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/receitas', receitasRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
