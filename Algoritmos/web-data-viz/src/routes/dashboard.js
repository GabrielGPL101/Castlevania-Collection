var express = require("express");
var router = express.Router();

// Faz uma variavel que define a rota após receber a requisição
var dashboardController = require("../controllers/dashboardController");

// Recebe a requisição para buscar as informações das KPIs e envia para o controllers verificar
router.get("/resumo/:idUsuario", function (req, res) {
    dashboardController.buscarResumo(req, res);
});

// Recebe a requisição para buscar as informações dos personagens escolhidos e envia para o controllers verificar
router.get("/personagens/:idUsuario", function (req, res) {
    dashboardController.buscarPersonagens(req, res);
});

//Recebe a requisição para buscar os jogos favoritados e envia para o controllers verificar
router.get("/favoritos/:idUsuario", function (req, res) {
    dashboardController.buscarFavoritos(req, res);
});

//Recebe a requisição para buscar a quantidade de acertos no quiz por tentativas e envia para o controllers verificar
router.get("/quiz/:idUsuario", function (req, res) {
    dashboardController.buscarQuiz(req, res);
});

module.exports = router;
