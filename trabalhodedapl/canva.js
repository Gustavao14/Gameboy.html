var canvas = document.getElementById("Jogo");
var ctx = canvas.getContext("2d");

// gravidade
var gravidade = 0.3;

// configurando os jogadores
var jogador1 = {
    x: 100,
    y: 500,
    largura: 30,
    altura: 30,
    velocidadeX: 0,
    velocidadeY: 0,
    noChao: false,
    cor: "#04ee8c",
    nome: "Jogador 1"
};

var jogador2 = {
    x: 650,
    y: 500,
    largura: 30,
    altura: 30,
    velocidadeX: 0,
    velocidadeY: 0,
    noChao: false,
    cor: "#4750d1",
    nome: "Jogador 2"
};
// plataformas
var plataformas = [
    { x: 0, y: 560, largura: 800, altura: 40 },   // Chão
    { x: 100, y: 460, largura: 200, altura: 15 },
    { x: 500, y: 460, largura: 200, altura: 15 },
    { x: 300, y: 370, largura: 200, altura: 15 },
    { x: 50, y: 270, largura: 180, altura: 15 },
    { x: 570, y: 270, largura: 180, altura: 15 },
    { x: 250, y: 180, largura: 300, altura: 15 }   // Última
];

// Triângulo
var objetivo = {
    x: 400, // Centro da tela
    y: 90,  // Perto do topo
    tamanho: 25
};

// os retangulos caindo
var retangulos = [];

// teclas
var teclas = {};

window.addEventListener("keydown", function(evento) {
    teclas[evento.code] = true;
});

window.addEventListener("keyup", function(evento) {
    teclas[evento.code] = false;
});

// caso dois retângulos se encostaram
function testarColisao(ret1, ret2) {
    return ret1.x < ret2.x + ret2.largura &&
           ret1.x + ret1.largura > ret2.x &&
           ret1.y < ret2.y + ret2.altura &&
           ret1.y + ret1.altura > ret2.y;
}


//movimentação
function atualizarJogador(j) {
    // conceito da gravidade
    j.velocidadeY += gravidade;

    // posição atualizada
    j.x += j.velocidadeX;
    j.y += j.velocidadeY;

    // Diminui a velocidade lateral aos poucos para ele não escorregar
    j.velocidadeX *= 0.8;

    // Impede o jogador de sair pelas laterais da tela
    if (j.x < 0) j.x = 0;
    if (j.x + j.largura > canvas.width) j.x = canvas.width - j.largura;

    j.noChao = false;

    // colisão com cada plataforma
    for (var i = 0; i < plataformas.length; i++) {
        var plat = plataformas[i];

        if (testarColisao(j, plat)) {
            // colisão do jogador
            if (j.velocidadeY > 0 && (j.y + j.altura - j.velocidadeY) <= plat.y) {
                j.y = plat.y - j.altura; // Coloca ele exatamente em cima da plataforma
                j.velocidadeY = 0;       // Para de cair
                j.noChao = true;         // Permite pular de novo
            }
        }
    }
}
 // reinicia o jogo
function reiniciar() {
    jogador1.x = 100; jogador1.y = 500; jogador1.velocidadeY = 0;
    jogador2.x = 650; jogador2.y = 500; jogador2.velocidadeY = 0;
    retangulos = []; // Limpeza
    teclas = []
}


// loop do jogo
function loopDoJogo() {
    
    // controles do jogador 1
    if (teclas["ArrowLeft"])  jogador1.velocidadeX = -4;
    if (teclas["ArrowRight"]) jogador1.velocidadeX = 4;
    if (teclas["ArrowUp"] && jogador1.noChao) {
        jogador1.velocidadeY = -9; // Força do pulo
        jogador1.noChao = false;
    }

    // controles do jogador 2
    if (teclas["KeyA"])  jogador2.velocidadeX = -4;
    if (teclas["KeyD"])  jogador2.velocidadeX = 4;
    if (teclas["KeyW"] && jogador2.noChao) {
        jogador2.velocidadeY = -9;
        jogador2.noChao = false;
    }

    // Atualizar posições e gravidade
    atualizarJogador(jogador1);
    atualizarJogador(jogador2);

    // gera novos retangulos caindo

    if (Math.random() < 0.10) { // 12% de chance a cada frame
        
        // Decisão se é quadrado ou retângulo comprido
        var retang = Math.random() > 0.5;
        
        retangulos.push({
            x: Math.random() * (canvas.width - 40),
            y: -10,
            largura: retang ? 50 : 25,
            altura: 25,
            velocidade: Math.random() * 2 + 2 // velocidade entre 2 e 4
        });
    }

    // mover os retangulos
   
    for (var i = retangulos.length - 1; i >= 0; i--) {
        var obs = retangulos[i];
        obs.y += obs.velocidade; // Faz cair

        // Se tocar no jogador 1, empurra ele para baixo
        if (testarColisao(jogador1, obs)) {
            jogador1.y += 20;
            retangulos.splice(i, 1); // remove o retangulo que atingiu o jogador
            continue;
        }
        
        // Se tocar no jogador 2
        if (testarColisao(jogador2, obs)) {
            jogador2.y += 20;
            retangulos.splice(i, 1); // remove o retangulo que atingiu o jogador
        }

        // Se o retangulo passou do fundo da tela, remove do jogo
        if (obs.y > canvas.height) {
            retangulos.splice(i, 1);
        }
    }
    // Cria uma caixinha ao redor do triângulo para testar colisão
    var caixaObjetivo = { x: objetivo.x - objetivo.tamanho, y: objetivo.y, largura: objetivo.tamanho * 2, altura: objetivo.tamanho };

    if (testarColisao(jogador1, caixaObjetivo)) {
        alert(" O jogador 1 venceu!");
        reiniciar();
    } else if (testarColisao(jogador2, caixaObjetivo)) {
        alert(" O jogador 2 venceu!");
        reiniciar();
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpeza
  
    // Desenha as Plataformas
    ctx.fillStyle = "#7f8c8d";
    for (var i = 0; i < plataformas.length; i++) {
        var plat = plataformas[i];
        ctx.fillRect(plat.x, plat.y, plat.largura, plat.altura);
    }

    // Desenha os retangulos
    ctx.fillStyle = "#e74c3c";
    for (var i = 0; i < retangulos.length; i++) {
        var obs = retangulos[i];
        ctx.fillRect(obs.x, obs.y, obs.largura, obs.altura);
    }

    // Desenha o triangulo amarelo
    ctx.fillStyle = "#f1c40f";
    ctx.beginPath();
    ctx.moveTo(objetivo.x, objetivo.y); // Ponta de cima
    ctx.lineTo(objetivo.x - objetivo.tamanho, objetivo.y + objetivo.tamanho); // Baixo esquerda
    ctx.lineTo(objetivo.x + objetivo.tamanho, objetivo.y + objetivo.tamanho); // Baixo direita
    ctx.closePath();
    ctx.fill();

    // Desenhar Jogador 1
    ctx.fillStyle = jogador1.cor;
    ctx.fillRect(jogador1.x, jogador1.y, jogador1.largura, jogador1.altura);

    // Desenhar Jogador 2
    ctx.fillStyle = jogador2.cor;
    ctx.fillRect(jogador2.x, jogador2.y, jogador2.largura, jogador2.altura);

    // Chama o próximo frame
    requestAnimationFrame(loopDoJogo);
}

// inicia o loop
loopDoJogo();