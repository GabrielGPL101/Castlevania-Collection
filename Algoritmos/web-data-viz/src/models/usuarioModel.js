var database = require("../database/config")

// Puxa os dados do banco de dados para fazer o Login do usuario
function autenticar(email, senha) {
    var instrucaoSql = `
        SELECT idUsuario, nickname, fkPersonagem FROM usuario WHERE email = '${email}' AND senha = '${senha}';
    `;
    return database.executar(instrucaoSql);
}

// Inseri as credenciais de cadastro no banco de dados
function cadastrar(nome, email, senha, fkPersonagem) {
    var instrucaoSql = `
        INSERT INTO usuario (nickname, email, senha, fkPersonagem) VALUES ('${nome}', '${email}', '${senha}', '${fkPersonagem}');
    `;
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar
};
