var database = require("../database/config");

function registrar(idUsuario, acertos) {
    var instrucaoSql = `
        INSERT INTO resultadoQuiz (acertos, fkUsuario) VALUES (${Number(acertos)}, ${Number(idUsuario)});
    `;
    return database.executar(instrucaoSql);
}

module.exports = {
    registrar
};
