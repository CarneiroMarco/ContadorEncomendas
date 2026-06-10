let numeroAtual = 0;
const capacidadeMaxima = 50;

const numero = document.getElementById("numero");
const contador = document.getElementById("contador");
const encomendas = document.getElementById("encomendas");
const alerta = document.getElementById("alerta");

const adicionar1 = document.getElementById("adicionar-1");
const adicionar2 = document.getElementById("adicionar-2");
const esvaziar = document.getElementById("esvaziar");

function atualizarPainel(){

    numero.textContent = numeroAtual;

    if (numeroAtual >= capacidadeMaxima){
        alerta.style.display = "block";

       document.querySelector(".topo").style.backgroundColor = "rgb(128, 2, 2)";
 
    }else{
        alerta.style.display = "none";

        document.querySelector(".topo").style.backgroundColor =  "#1f9b50";
    }

}

adicionar1.addEventListener("click", () => {

    if(numeroAtual < capacidadeMaxima){
        numeroAtual++;
        atualizarPainel();
    }
});

adicionar2.addEventListener("click", () => {

    if(numeroAtual < capacidadeMaxima){
        numeroAtual+= 5;

        if(numeroAtual > capacidadeMaxima){
            numeroAtual = capacidadeMaxima;
        }
        atualizarPainel();
    }
});

esvaziar.addEventListener("click", () => {
    numeroAtual = 0;
    atualizarPainel();
});

atualizarPainel();