// Faz uma variavel que define a rota após receber a requisição
var quizModel = require("../models/quizModel");

/* Recebe a requisição faz a validação das respostas e
envia para o models fazer o insert dos resultados no
banco de dados
*/
function registrar(req, res) {
    var idUsuario = Number(req.body.usuarioServer);
    var respostasQuiz = req.body.respostasServer;
    var gabaritoQuiz = ["B", "C", "A", "D"];
    var perguntasRespondidas = 0;
    var acertos = 0;
    var respostasInvalidas = 0;

    if (!(idUsuario > 0) || idUsuario % 1 != 0) {
        res.status(400).send("Usuário inválido.");
    } else if (!Array.isArray(respostasQuiz) || respostasQuiz.length != gabaritoQuiz.length) {
        res.status(400).send("Responda às quatro perguntas.");
    } else {
        for (var i = 0; i < respostasQuiz.length; i++) {
            if (respostasQuiz[i] != "") {
                perguntasRespondidas++;
            }
            if (respostasQuiz[i] !== "A" && respostasQuiz[i] !== "B" && respostasQuiz[i] !== "C" && respostasQuiz[i] !== "D") {
                respostasInvalidas++;
            }
        }

        if (perguntasRespondidas < respostasQuiz.length) {
            res.status(400).send("Responda às quatro perguntas.");
        } else if (respostasInvalidas > 0) {
            res.status(400).send("Escolha uma alternativa de A a D em cada pergunta.");
        } else {
            for (var i = 0; i < respostasQuiz.length; i++) {
                if (respostasQuiz[i] == gabaritoQuiz[i]) {
                    acertos++;
                }
            }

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
