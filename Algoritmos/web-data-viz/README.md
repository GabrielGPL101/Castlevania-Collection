# Castlevania Collection — Web Data Viz

Projeto acadêmico Castlevania Collection, com execução local.

## Como executar

1. Ligue a VM e mantenha o redirecionamento da porta 3307 para o MySQL.
2. No MySQL Workbench, execute uma única vez o arquivo `src/database/script-tabelas.sql`.
3. Esse script cria o banco `castlevaniaCollection`, as tabelas e os quatro jogos e personagens iniciais. Se o banco já existir, não execute novamente o script de criação.
4. Abra o terminal na pasta `Algoritmos/web-data-viz`.
5. Execute `npm install` se as dependências ainda não estiverem instaladas.
6. Execute `npm start` e acesse http://localhost:3333.

A configuração de conexão continua em `src/database/config.js`. Foram mantidos o host local, a porta do MySQL e as configurações de conexão dos arquivos de ambiente. O banco configurado em ambos os arquivos é `castlevaniaCollection`.

Crie uma conta pela página de cadastro, com um apelido, um e-mail, uma senha e um personagem. Entre usando os dados cadastrados.

## Estrutura do projeto

- `public/`: páginas, arquivos CSS, imagens e JavaScript do site.
- `src/routes/`: rotas que encaminham as requisições.
- `src/controllers/`: recebem e validam os dados e chamam os models.
- `src/models/`: consultas SQL.
- `src/database/config.js`: conexão e execução das consultas, com o arquivo original da Web Data Viz.
- `src/database/script-tabelas.sql`: modelagem e cadastro inicial dos jogos e personagens.

Fluxo: navegador → fetch → route → controller → model → database → MySQL.

## Funcionamento

- Cadastro: insere um usuário no banco.
- Login: consulta as credenciais cadastradas; recebe o ID, o apelido e o personagem.
- Sessão: esses três valores são guardados apenas no sessionStorage do navegador, seguindo o exemplo da Web Data Viz. Sair limpa o sessionStorage e volta à Home.
- Favoritos: inclusão, remoção e consulta dos jogos favoritos no banco.
- Quiz: calcula e registra os acertos de uma tentativa.
- Dashboard: consulta os dados do banco.

Não existe autenticação de sessão no servidor nesta versão. Por isso ela não deve ser publicada nem usada com contas e dados reais. O servidor é iniciado apenas no endereço local.

## Rotas

| Método | Caminho |
|---|---|
| POST | /usuarios/cadastrar |
| POST | /usuarios/autenticar |
| GET | /favoritos/listar/:idUsuario |
| POST | /favoritos/cadastrar |
| DELETE | /favoritos/remover/:idUsuario/:idJogo |
| POST | /quiz/registrar |
| GET | /dashboard/resumo/:idUsuario |
| GET | /dashboard/personagens/:idUsuario |
| GET | /dashboard/favoritos/:idUsuario |
| GET | /dashboard/quiz/:idUsuario |

As consultas de cadastro e login são montadas no Model com strings SQL e interpolação direta de variáveis, seguindo o padrão original da Web Data Viz, antes de chamar `database.executar(instrucaoSql)`. O arquivo de conexão é idêntico ao original da Web Data Viz. Não foram acrescentadas dependências. A interpolação direta não protege contra injeção SQL e pode causar erros com caracteres especiais. Não utilize esta implementação com dados reais nem em um servidor público.
