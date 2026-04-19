var timerId = null; // variavel que armazena a chamada da função timeout
var jogoAtivo = true;

function iniciaJogo(){
    var url = window.location.search;
    var nivel_jogo = url.replace("?", "");
    var tempo_segundos = 0;

    if(nivel_jogo == 1){ // facil -> 120 segundos
        tempo_segundos = 120;
    }

    if(nivel_jogo == 2){ // normal -> 60 segundos
        tempo_segundos = 60;
    }

    if(nivel_jogo == 3){ // dificil -> 30 segundos
        tempo_segundos = 30;
    }

    // inserindo segundos no span
    document.getElementById('cronometro').innerHTML = tempo_segundos;

    // quantidade de balões
    var qtde_baloes = 80;

    cria_baloes(qtde_baloes);

    // imprimir quantidade de balões inteiros e estourados
    document.getElementById('baloes_inteiros').innerHTML = qtde_baloes;
    document.getElementById('baloes_estourados').innerHTML = 0;

    contagem_tempo(tempo_segundos);
}

function contagem_tempo(segundos){

    if(segundos < 0){
        clearTimeout(timerId);
        game_over();
        return;
    }

    document.getElementById('cronometro').innerHTML = segundos;

    segundos--;

    timerId = setTimeout(function(){
        contagem_tempo(segundos);
    }, 1000);
}

function game_over(){
    jogoAtivo = false;
    alert("Fim de jogo, você não conseguiu estourar todos os balões");
}

function cria_baloes(qtde_baloes){
    for(var i = 1; i <= qtde_baloes; i++){

        var balao = document.createElement("img");
        balao.src = '../img/balao_azul_pequeno.png';
        balao.style.margin = '10px';
        balao.id = 'b' + i;

        balao.onclick = function(){
            estourar(this); 
        }

        document.getElementById('cenario').appendChild(balao);
    }
}

function estourar(e){

    if(!jogoAtivo)return;

    var id_balao = e.id;

    // impedir que o mesmo balão seja estourado mais de uma vez
    if(document.getElementById(id_balao).src.indexOf("estourado") == -1){

        document.getElementById(id_balao).src = '../img/balao_azul_pequeno_estourado.png';
        pontuacao(-1);
    }
}

function pontuacao(acao){

    var baloes_inteiros = document.getElementById('baloes_inteiros').innerHTML;
    var baloes_estourados = document.getElementById('baloes_estourados').innerHTML;

    baloes_inteiros = parseInt(baloes_inteiros);
    baloes_estourados = parseInt(baloes_estourados);

    baloes_inteiros = baloes_inteiros + acao;
    baloes_estourados = baloes_estourados - acao;

    document.getElementById('baloes_inteiros').innerHTML = baloes_inteiros;
    document.getElementById('baloes_estourados').innerHTML = baloes_estourados;

    situacao_jogo(baloes_inteiros);
}

function situacao_jogo(baloes_inteiros){

    if(baloes_inteiros == 0){
        jogoAtivo = false;
        alert('Parabéns, você conseguiu estourar todos os balões a tempo');
        parar_jogo();
    }
}

function parar_jogo(){
    jogoAtivo = false;
    clearTimeout(timerId);
}