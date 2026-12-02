var express = require("express");
var router = express.Router();

// Cria uma variavel que faz o caminho para o controller
var quizController = require("../controllers/quizController");

// Recebe uma requisição de registro de jogo favoritos e envia para o controllers fazer a verificação
router.post("/registrar", function (req, res) {
    quizController.registrar(req, res);
});

module.exports = router;
