var quizModel = require("../models/quizModel");

function registrar(req, res) {
    var idUsuario = Number(req.body.usuarioServer);
    var respostas = req.body.respostasServer;
    var gabarito = ["B", "C", "A", "D"];
    var acertos = 0;
    var respostasInvalidas = 0;

    if (!(idUsuario > 0) || idUsuario % 1 != 0) {
        res.status(400).send("Usuário inválido.");
    } else if (respostas == undefined || respostas.length != 4) {
        res.status(400).send("Responda às quatro perguntas.");
    } else {
        for (var i = 0; i < respostas.length; i++) {
            if (respostas[i] !== "A" && respostas[i] !== "B" && respostas[i] !== "C" && respostas[i] !== "D") {
                respostasInvalidas++;
            }
            if (respostas[i] == gabarito[i]) {
                acertos++;
            }
        }
        if (respostasInvalidas > 0) {
            res.status(400).send("Escolha uma alternativa de A a D em cada pergunta.");
        } else {
            quizModel.registrar(idUsuario, acertos)
                .then(
                    function (resultado) {
                        res.json({ idResultado: resultado.insertId, acertos: acertos });
                    }
                ).catch(
                    function (erro) {
                        console.log("Erro ao registrar quiz: ", erro.sqlMessage);
                        res.status(500).send("Não foi possível registrar o resultado do quiz.");
                    }
                );
        }
    }
}

module.exports = {
    registrar
};
