// Faz uma variavel que define a rota após receber a requisição
var usuarioModel = require("../models/usuarioModel");

/* Recebe a requisição de login e faz as validações
e envia para o models fazer o select no banco
------------------------------------------------------*/
function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined || senha == undefined) {
        res.status(400).send("Preencha o e-mail e a senha.");
    } else if (typeof email != "string" || typeof senha != "string") {
        res.status(403).send("Email e/ou senha inválido(s)");
    } else {
        email = email.trim();
        var posicaoArroba = email.indexOf("@");
        var posicaoPonto = email.indexOf(".", posicaoArroba + 1);

        if (email == "" || senha.trim() == "") {
            res.status(400).send("Preencha o e-mail e a senha.");
        } else if (posicaoArroba <= 0 || email.indexOf("@", posicaoArroba + 1) != -1 || posicaoPonto <= posicaoArroba + 1 || posicaoPonto >= email.length - 1 || email[0] == "." || email[posicaoArroba - 1] == "." || email[email.length - 1] == "." || email.includes(" ") || email.includes("..") || email.includes("\t") || email.includes("\n")) {
            res.status(400).send("Informe um e-mail válido, como nome@exemplo.com.");
        } else {
            usuarioModel.autenticar(email, senha)
                .then(
                    function (resultadoAutenticar) {
                        console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);

                        if (resultadoAutenticar.length == 1) {
                            res.json({
                                id: resultadoAutenticar[0].idUsuario,
                                nome: resultadoAutenticar[0].nickname,
                                fkPersonagem: resultadoAutenticar[0].fkPersonagem
                            });
                        } else if (resultadoAutenticar.length == 0) {
                            res.status(403).send("Email e/ou senha inválido(s)");
                        } else {
                            res.status(403).send("Mais de um usuário com o mesmo login e senha!");
                        }
                    }
                ).catch(
                    function (erro) {
                        console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                        res.status(500).send("Não foi possível realizar o login. Confira a conexão com o banco.");
                    }
                );
        }
    }
}

/* Recebe a requisição de cadastro e faz as validações
e envia para o models fazer insert no banco
------------------------------------------------------*/
function cadastrar(req, res) {
    var apelido = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;
    var fkPersonagem = Number(req.body.personagemServer);
    var caracteresInvalidos = 0;
    var caracteresPermitidos = [
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
        "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
        "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "_"
    ];

    if (!(fkPersonagem >= 1 && fkPersonagem <= 4) || fkPersonagem % 1 != 0) {
        res.status(400).send("Escolha um dos quatro personagens.");
    } else if (apelido == undefined || email == undefined || senha == undefined) {
        res.status(400).send("Preencha todos os campos.");
    } else if (typeof apelido != "string" || typeof email != "string" || typeof senha != "string") {
        res.status(400).send("Informe dados válidos para o cadastro.");
    } else {
        email = email.trim();
        var posicaoArroba = email.indexOf("@");
        var posicaoPonto = email.indexOf(".", posicaoArroba + 1);

        if (apelido.trim() == "" || email == "" || senha.trim() == "") {
            res.status(400).send("Preencha todos os campos.");
        } else if (apelido.length < 3 || apelido.length > 100) {
            res.status(400).send("O apelido deve ter entre 3 e 100 caracteres.");
        } else {
            for (var i = 0; i < apelido.length; i++) {
                if (caracteresPermitidos.indexOf(apelido[i]) == -1) {
                    caracteresInvalidos++;
                }
            }

            if (caracteresInvalidos > 0) {
                res.status(400).send("Use apenas letras sem acento, números e sublinhado no apelido.");
            } else if (posicaoArroba <= 0 || email.indexOf("@", posicaoArroba + 1) != -1 || posicaoPonto <= posicaoArroba + 1 || posicaoPonto >= email.length - 1 || email[0] == "." || email[posicaoArroba - 1] == "." || email[email.length - 1] == "." || email.includes(" ") || email.includes("..") || email.includes("\t") || email.includes("\n") || email.length > 300) {
                res.status(400).send("Informe um e-mail válido, como nome@exemplo.com.");
            } else if (senha.length < 8) {
                res.status(400).send("A senha deve ter pelo menos 8 caracteres.");
            } else if (senha.length > 300) {
                res.status(400).send("Informe uma senha válida de até 300 caracteres.");
            } else {
                usuarioModel.cadastrar(apelido, email, senha, fkPersonagem)
                    .then(
                        function (resultado) {
                            res.json(resultado);
                        }
                    ).catch(
                        function (erro) {
                            console.log("\nHouve um erro ao realizar o cadastro! Erro: ", erro.sqlMessage);
                            res.status(500).send("Não foi possível cadastrar. Confira o banco e os dados informados.");
                        }
                    );
            }
        }
    }
}

module.exports = {
    autenticar,
    cadastrar
}
