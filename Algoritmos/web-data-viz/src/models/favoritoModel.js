var database = require("../database/config");

function listar(idUsuario) {
    var instrucaoSql = `
        SELECT fkJogo FROM favorito WHERE fkUsuario = ${Number(idUsuario)} ORDER BY fkJogo;
    `;
    return database.executar(instrucaoSql);
}

function cadastrar(idUsuario, idJogo) {
    var instrucaoSql = `
        INSERT INTO favorito (fkUsuario, fkJogo) VALUES (${Number(idUsuario)}, ${Number(idJogo)});
    `;
    return database.executar(instrucaoSql);
}

function remover(idUsuario, idJogo) {
    var instrucaoSql = `
        DELETE FROM favorito WHERE fkUsuario = ${Number(idUsuario)} AND fkJogo = ${Number(idJogo)};
    `;
    return database.executar(instrucaoSql);
}

module.exports = {
    listar,
    cadastrar,
    remover
};
