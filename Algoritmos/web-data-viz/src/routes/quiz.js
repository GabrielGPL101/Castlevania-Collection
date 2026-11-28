// Cria uma variavel que caham o servidor e depois uma que armazena o objeto e organzia as rotas
var express = require("express");
var router = express.Router();

// Cria uma variavel que faz o caminho para o controller
var quizController = require("../controllers/quizController");

router.post("/registrar", function (req, res) {
    quizController.registrar(req, res);
});

module.exports = router;
