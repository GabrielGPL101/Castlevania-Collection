// Faz uma variavel que define a rota após receber a requisição
var dashboardModel = require("../models/dashboardModel");

// Recebe a requisição para buscar as informações das KPIs, e envia para o models
function buscarResumo(req, res) {
    dashboardModel.buscarResumo()
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("Erro ao consultar o painel: ", erro.sqlMessage);
                res.status(500).send("Não foi possível consultar os dados do painel.");
            }
        );
}

// Recebe a requisição para buscar a quantidade de vezes em que os personagens foram escolhidos, e envia para o models
function buscarPersonagens(req, res) {
    dashboardModel.buscarPersonagens()
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("Erro ao consultar o painel: ", erro.sqlMessage);
                res.status(500).send("Não foi possível consultar os dados do painel.");
            }
        );
}

// Recebe a requisição para buscar os jogos favoritados e envia para o models
function buscarFavoritos(req, res) {
    dashboardModel.buscarFavoritos()
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("Erro ao consultar o painel: ", erro.sqlMessage);
                res.status(500).send("Não foi possível consultar os dados do painel.");
            }
        );
}

// Recebe a requisição para buscar a quantidade de acertos do quiz e envia para o models
function buscarQuiz(req, res) {
    dashboardModel.buscarQuiz()
        .then(
            function (resultado) {
                res.json(resultado);
            }
        ).catch(
            function (erro) {
                console.log("Erro ao consultar o painel: ", erro.sqlMessage);
                res.status(500).send("Não foi possível consultar os dados do painel.");
            }
        );
}

module.exports = {
    buscarResumo,
    buscarPersonagens,
    buscarFavoritos,
    buscarQuiz
};
