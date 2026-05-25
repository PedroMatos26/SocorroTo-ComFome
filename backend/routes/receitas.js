const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {

    const receitas = [
        {
            nome: "Lasanha",
            descricao: "Lasanha deliciosa e fácil",
            imagem: "img/frango-a-parmegiana-1906.jpg"
        },
        {
            nome: "Brownie",
            descricao: "Brownie rápido de chocolate",
            imagem: "img/Brownie-de-chocolate.png"
        },
        {
            nome: "Milk Shake",
            descricao: "Milk shake cremoso",
            imagem: "img/milk-shake-caseiro-1.jpg"
        }
    ];

    res.json(receitas);
});

module.exports = router;
