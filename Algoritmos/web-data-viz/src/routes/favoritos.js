var express = require("express");
var router = express.Router();

var favoritoController = require("../controllers/favoritoController");

router.get("/listar/:idUsuario", function (req, res) {
    favoritoController.listar(req, res);
});

router.post("/cadastrar", function (req, res) {
    favoritoController.cadastrar(req, res);
});

router.delete("/remover/:idUsuario/:idJogo", function (req, res) {
    favoritoController.remover(req, res);
});

module.exports = router;
