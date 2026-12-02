var express = require("express");
var router = express.Router();

// Faz uma variavel que define a rota após receber a requisição
var favoritoController = require("../controllers/favoritoController");

// Recebe a requisição para mostrar todos os jogos favoritos do usuario e envia para o controllers verificar
router.get("/listar/:idUsuario", function (req, res) {
    favoritoController.listar(req, res);
});

// Recebe a requisição para favoritar um jogo e envia para o controlles verificar
router.post("/cadastrar", function (req, res) {
    favoritoController.cadastrar(req, res);
});

// Recebe a requisição para remover um jogo favoritado e envia para o controllers verificar
router.delete("/remover/:idUsuario/:idJogo", function (req, res) {
    favoritoController.remover(req, res);
});

module.exports = router;
