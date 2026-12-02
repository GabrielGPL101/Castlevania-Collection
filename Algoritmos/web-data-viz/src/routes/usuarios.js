var express = require("express");
var router = express.Router();

// Faz uma variavel que define a rota após receber a requisição
var usuarioController = require("../controllers/usuarioController");

//Recebe uma requisição de cadastro e envia para o controllers fazer a verificação
router.post("/cadastrar", function (req, res) {
    usuarioController.cadastrar(req, res);
})

//Recebe uma requisição de login e envia para o controllers fazer a verificação
router.post("/autenticar", function (req, res) {
    usuarioController.autenticar(req, res);
});

module.exports = router;
