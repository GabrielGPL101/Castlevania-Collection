var express = require("express");
var router = express.Router();

// Recebe a requisição de acesso ao servidor, depois renderiza a pagina principal.

router.get("/", function (req, res) {
    res.render("index");
});

module.exports = router;
