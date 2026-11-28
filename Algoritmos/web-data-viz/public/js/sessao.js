let idUsuario = 0;
let imagensPersonagens = ['alucard.png', 'nathan.png', 'juste.png', 'soma.png'];

function carregarSessao(paginaInicial) {
    let usuario = {
        id: Number(sessionStorage.ID_USUARIO),
        nome: sessionStorage.NOME_USUARIO,
        fkPersonagem: Number(sessionStorage.PERSONAGEM_USUARIO)
    };

    if (usuario.id > 0 && usuario.nome
        && usuario.fkPersonagem >= 1 && usuario.fkPersonagem <= imagensPersonagens.length) {
        if (paginaInicial == 'visitante') {
            window.location.replace('/index.html');
        } else {
            mostrarMenuConectado(usuario, paginaInicial);
        }
    } else {
        sessionStorage.clear();
        mostrarVisitante(paginaInicial);
    }
}

function mostrarVisitante(paginaInicial) {
    if (paginaInicial == true) {
        opcoesMenu.innerHTML = '<a href="cadastro.html">Cadastro</a> <a href="login.html">Login</a>';
        botaoPersonagem.innerHTML = '<a class="botao" href="cadastro.html#personagens">Escolher personagem <span aria-hidden="true">→</span></a>';
    } else if (paginaInicial == false) {
        window.location.replace('/login.html');
    }
}

function mostrarMenuConectado(usuario, paginaInicial) {
    idUsuario = Number(usuario.id);
    mostrarUsuario(usuario);
    if (paginaInicial == true) {
        opcoesMenu.innerHTML = '<button class="botaoFavoritosMenu" type="button" onclick="abrirFavoritos()">Favoritos</button> '
            + '<a href="quiz.html">Quiz</a> <a href="dashboard.html">Dashboard</a>';
        mostrarBotoesFavoritos();
        carregarFavoritos();
    }
}

function mostrarUsuario(usuario) {
    let apelido = '';
    for (let i = 0; i < usuario.nome.length; i++) {
        let letra = usuario.nome[i];
        if (letra == '&') {
            apelido += '&amp;';
        } else if (letra == '<') {
            apelido += '&lt;';
        } else if (letra == '>') {
            apelido += '&gt;';
        } else {
            apelido += letra;
        }
    }
    nomeUsuario.innerHTML = apelido;

    let idPersonagem = Number(usuario.fkPersonagem);
    if (idPersonagem >= 1 && idPersonagem <= imagensPersonagens.length) {
        let imagem = imagensPersonagens[idPersonagem - 1];
        divIconeUsuario.innerHTML = '<img class="imagemIcone" src="imagens/' + imagem + '" alt="">';
    }

    localBotaoSair.innerHTML = '<button class="botaoSair" type="button" onclick="sair()">Sair</button>';
}

function sair() {
    sessionStorage.clear();
    window.location = 'index.html';
}

window.onpageshow = function (evento) {
    if (evento.persisted) {
        window.location.reload();
    }
};
