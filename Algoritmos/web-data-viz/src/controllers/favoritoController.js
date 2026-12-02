// Faz uma variavel que define a rota após receber a requisição
var favoritoModel = require("../models/favoritoModel");

// Recebe a requisição para listar os jogos favoritos, faz a verificação e envia para o models
function listar(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    if (!(idUsuario > 0) || idUsuario % 1 != 0) {
        res.status(400).send("Usuário inválido.");
    } else {
        favoritoModel.listar(idUsuario)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log("Erro ao consultar favoritos: ", erro.sqlMessage);
                    res.status(500).send("Não foi possível consultar os favoritos.");
                }
            );
    }
}

// Recebe a requisição para cadastrar um novo favorito, faz a verificação e envia para o models
function cadastrar(req, res) {
    var idUsuario = Number(req.body.usuarioServer);
    var idJogo = Number(req.body.jogoServer);
    if (!(idUsuario > 0) || idUsuario % 1 != 0) {
        res.status(400).send("Usuário inválido.");
    } else if (!(idJogo >= 1 && idJogo <= 4) || idJogo % 1 != 0) {
        res.status(400).send("Jogo inválido.");
    } else {
        favoritoModel.cadastrar(idUsuario, idJogo)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log("Erro ao favoritar: ", erro.sqlMessage);
                    res.status(500).send("Não foi possível favoritar o jogo.");
                }
            );
    }
}

// Recebe a requisição para remover um jogo favoritado, faz a verificação e envia para o models
function remover(req, res) {
    var idUsuario = Number(req.params.idUsuario);
    var idJogo = Number(req.params.idJogo);
    if (!(idUsuario > 0) || idUsuario % 1 != 0) {
        res.status(400).send("Usuário inválido.");
    } else if (!(idJogo >= 1 && idJogo <= 4) || idJogo % 1 != 0) {
        res.status(400).send("Jogo inválido.");
    } else {
        favoritoModel.remover(idUsuario, idJogo)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log("Erro ao remover favorito: ", erro.sqlMessage);
                    res.status(500).send("Não foi possível remover o favorito.");
                }
            );
    }
}

module.exports = {
    listar,
    cadastrar,
    remover
};
