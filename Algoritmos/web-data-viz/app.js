// Escolhe o tipo de configuração do banco de dados (Desenvolvimento ou produção)
var ambiente_processo = 'desenvolvimento';

// O tipo de arquivo muda dependendo do ambiente de processo escolhido
var caminho_env = ambiente_processo === 'producao' ? '.env' : '.env.dev';

// carrega as configurações do 'caminho_env'
require("dotenv").config({ path: caminho_env });

// Carrega as bibliotecas e cria o serivdor
var express = require("express");
var cors = require("cors");
var path = require("path");
var PORTA_APP = process.env.APP_PORT;
var HOST_APP = process.env.APP_HOST;

// Cria o servidor utilizando o Express
var app = express();

// Carrega os arquivos de rotas (Sempre que uma rota nova é adicionada é preciso criar uma nova variavel aqui)
var indexRouter = require("./src/routes/index");
var usuarioRouter = require("./src/routes/usuarios");
var favoritoRouter = require("./src/routes/favoritos");
var quizRouter = require("./src/routes/quiz");
var dashboardRouter = require("./src/routes/dashboard");

// Configura o servidor para receber requisições e disponibilizar os arquivos públicos
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use(cors());

// Registrar os endereços das rotas (Sempre que uma rota nova é adicionada é preciso criar uma nova variavel aqui)
app.use("/", indexRouter);
app.use("/usuarios", usuarioRouter);
app.use("/favoritos", favoritoRouter);
app.use("/quiz", quizRouter);
app.use("/dashboard", dashboardRouter);

// Inicia o servidor na porta configurada
if (process.env.DB_DATABASE == "castlevaniaCollection" && process.env.DB_HOST == "127.0.0.1") {
    app.listen(PORTA_APP, "127.0.0.1", function () {
        console.log(`Servidor: http://${HOST_APP}:${PORTA_APP}`);
    });
} else {
    console.log("Configure o banco local castlevaniaCollection e o host 127.0.0.1.");
}
