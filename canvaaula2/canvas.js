var canvas = document.querySelector('canvas');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
var c = canvas.getContext('2d');
var x = 200;
var dx = 2;
var velocidade = dx;
var teclas = {};
var mouseX = 0
var mouseY = 0
var x = 250, y = 150;
c.fillStyle = 'rgba(0, 0, 0, 0.86)';
c.fillRect(100,100,70,70);
canvas.addEventListener("mousemove", function (event){
    const rect = canvas.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseX = event.clientX - rect.right;
    mouseY = event.clientY - rect.top;
    mouseY = event.clientY - rect.down;
})
document.addEventListener("keydown", (event)=>{
    teclas[event.key] = true;
});
document.addEventListener("keyup", (event) => {
teclas[event.key] = false;
});

for (let x = 0; x < 5; x++) {
    c.fillStyle = 'rgba(109, 224, 33, 0.86)';
    
    const randomX = Math.floor(Math.random() * (canvas.width - 70));
    const randomY = Math.floor(Math.random() * (canvas.height - 70));
    
    c.fillRect(randomX, randomY, 70, 70);
}
//quero fazer com que a cobrinha cresça toda vez que comesse um quadrado
function animate(){ 
    requestAnimationFrame(animate);
    c.clearRect(0,0,innerWidth,innerHeight);
    if (teclas["ArrowUp"]) y -= velocidade;
    if (teclas["ArrowDown"]) y += velocidade;
    if (teclas["ArrowLeft"]) x -= velocidade;
    if (teclas["ArrowRight"]) x += velocidade;

    c.fillStyle = "rgba(200,220,200,0.86)";
    c.fillRect(x,y,200,30);
    if((x+200)>innerWidth){
        dx = -dx;
    }
}

animate();
