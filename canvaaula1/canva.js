var canva = document.querySelector('canvas');
canva.width = window.innerWidth;
canva.height = window.innerHeight;

var c = canva.getContext('2d');
c.fillStyle = 'rgba(0,255,0,0.5)';
c.fillRect(100, 100, 100, 100);

c.beginPath();
c.moveTo(50,500);
c.lineTo(300,100);
c.strokeStyle = "green";
c.stroke();

c.beginPath();
c.arc(400,400,60,0, Math.PI * 2, false);
c.strokeStyle = "#FF2205"
c.stroke();
function corAleatoria() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgb(${r}, ${g}, ${b})`;
}


// POSIÇÃO ALEATÓRIA
function posicaoAleatoria(max) {
    return Math.floor(Math.random() * max);
}


// =========================
// 10 QUADRADOS
// =========================
for (let i = 0; i < 10; i++) {

    const quadrado = document.createElement("div");

    quadrado.classList.add("forma", "quadrado");

    quadrado.style.backgroundColor = corAleatoria();

    quadrado.style.left = posicaoAleatoria(window.innerWidth - 50) + "px";

    quadrado.style.top = posicaoAleatoria(window.innerHeight - 50) + "px";

    tela.appendChild(quadrado);
}



// =========================
// 10 RETAS
// =========================
for (let i = 0; i < 10; i++) {

    const reta = document.createElement("div");

    reta.classList.add("forma", "reta");

    reta.style.backgroundColor = corAleatoria();

    reta.style.left = posicaoAleatoria(window.innerWidth - 120) + "px";

    reta.style.top = posicaoAleatoria(window.innerHeight - 10) + "px";

    tela.appendChild(reta);
}



// 30 CÍRCULOS
for (let i = 0; i < 30; i++) {

    const circulo = document.createElement("div");

    circulo.classList.add("forma", "circulo");


    // TAMANHO ALEATÓRIO
    const tamanho = Math.floor(Math.random() * 80) + 20;

    circulo.style.width = tamanho + "px";
    circulo.style.height = tamanho + "px";


    // COR ALEATÓRIA
    circulo.style.backgroundColor = corAleatoria();


    // POSIÇÃO ALEATÓRIA
    circulo.style.left = posicaoAleatoria(window.innerWidth - tamanho) + "px";

    circulo.style.top = posicaoAleatoria(window.innerHeight - tamanho) + "px";

    tela.appendChild(circulo);
}
    this.movimentar = function () {
        //Incrementando a posição em 1px
        this.posX = this.posX + this.velX;

        //Se o objeto atingir o limite horizontal positivo, altera sentido de movimento
        if(((this.posX+this.tamanho) >= window.innerWidth) || (this.posX <= 0)) {
            this.velX = -this.velX;
            colision();
        }

        this.posY = this.posY + this.velY;

        if(((this.posY+this.tamanho) >= window.innerHeight) || (this.posY <= 0)) {
            this.velY = -this.velY;
            colision();
        }
    }
    function animate () {
    requestAnimationFrame(animate);

    c.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for(b=0;b<quadrado.length;b++) {
        quadrado[b].desenhar();
        quadrado[b].movimentar();
    }
}
function colision (){
        
    vermelho = Math.random()*255;
    verde = Math.random()*255;
    azul = Math.random()*255;
}
function createObjects (){

    for(var j=0; j < 40; j++) {   
        console.log((colorArray.lenght)-1);
        rectArray.push(new Rect(Math.random()*80, Math.random()*80, Math.random()*5, Math.random()*5,Math.random()*10, colorArray[Math.floor(Math.random()*(4))]));
        }
}
createObjects();
animate();
