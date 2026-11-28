var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController");

router.get("/resumo/:idUsuario", function (req, res) {
    dashboardController.buscarResumo(req, res);
});

router.get("/personagens/:idUsuario", function (req, res) {
    dashboardController.buscarPersonagens(req, res);
});

router.get("/favoritos/:idUsuario", function (req, res) {
    dashboardController.buscarFavoritos(req, res);
});

router.get("/quiz/:idUsuario", function (req, res) {
    dashboardController.buscarQuiz(req, res);
});

module.exports = router;
