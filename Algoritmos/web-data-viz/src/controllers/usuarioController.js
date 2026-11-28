var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined || email == "") {
        res.status(400).send("Informe o e-mail.");
    } else if (senha == undefined || senha == "") {
        res.status(400).send("Informe a senha.");
    } else if (email !== String(email) || senha !== String(senha)) {
        res.status(403).send("Email e/ou senha inválido(s)");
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

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;
    var fkPersonagem = Number(req.body.personagemServer);

    // Faça as validações dos valores
    if (nome == undefined || nome !== String(nome) || nome.length < 3 || nome.length > 100) {
        res.status(400).send("O apelido deve ter entre 3 e 100 caracteres.");
    } else if (email == undefined || email !== String(email) || email.length == 0 || email.length > 300) {
        res.status(400).send("Informe um e-mail válido.");
    } else if (senha == undefined || senha !== String(senha) || senha == "" || senha.length > 300) {
        res.status(400).send("Informe uma senha válida de até 300 caracteres.");
    } else if (!(fkPersonagem >= 1 && fkPersonagem <= 4) || fkPersonagem % 1 != 0) {
        res.status(400).send("Escolha um dos quatro personagens.");
    } else {

        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        usuarioModel.cadastrar(nome, email, senha, fkPersonagem)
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

module.exports = {
    autenticar,
    cadastrar
}
