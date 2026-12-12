console.log("ARQUIVO FICHA INICIADO");

let parametros= new URLSearchParams(window.location.search);

let nome = parametros.get("marcado");
document.getElementById("marcado").textContent = nome;

let nomej = parametros.get("jogador");
document.getElementById("jogador").textContent = nomej;

let nomeo = parametros.get("origem");
document.getElementById("origem").textContent = nomeo;

let nomec = parametros.get("classe");
document.getElementById("classe").textContent = nomec;

let nomen = parametros.get("nex");
document.getElementById("nex").textContent = nomen;

let nomef = parametros.get("forca");
document.getElementById("forca").textContent = nomef;

let nomea = parametros.get("agilidade");
document.getElementById("agilidade").textContent = nomea;

let nomev = parametros.get("vigor");
document.getElementById("vigor").textContent = nomev;

let nomei = parametros.get("intelecto");
document.getElementById("intelecto").textContent = nomei;

let nomep = parametros.get("presenca");
document.getElementById("presenca").textContent = nomep;

let nomeh = parametros.get("historia");
document.getElementById("historia").textContent = nomeh;

//vida, sanidade e pontos de esforço
let pvmax = 30;
let sanmax = 20;
let pemax = 10;
function atualizarBarra(atual, maximo, idBarra, idTexto) {
    let porcentagem = (atual / maximo) * 100;

    document.getElementById(idBarra).style.width = porcentagem + "%";
    document.getElementById(idTexto).textContent = atual;
}


let pvatual = pvmax
document.getElementById("pv").textContent = pvatual;   

let varmenospv = document.getElementById("menospv");
let varmaispv = document.getElementById("maispv");

varmenospv.addEventListener("click", function() {
    pvatual = Math.max(0, pvatual - 1);
    atualizarBarra(pvatual, pvmax, "barraPV", "pv");
});

varmaispv.addEventListener("click", function() {
    pvatual = Math.min(pvmax, pvatual + 1);
    atualizarBarra(pvatual, pvmax, "barraPV", "pv");
});

let sanatual = sanmax

let varmenossan = document.getElementById("menossan");
let varmaissan = document.getElementById("maissan");

varmenossan.addEventListener("click", function() {
    sanatual = Math.max(0, sanatual - 1);
    atualizarBarra(sanatual, sanmax, "barraSAN", "san");
});

varmaissan.addEventListener("click", function() {
    sanatual = Math.min(sanmax, sanatual + 1);
    atualizarBarra(sanatual, sanmax, "barraSAN", "san");
});

let peatual = pemax

let varmenospe = document.getElementById("menospe");
let varmaispe = document.getElementById("maispe");

varmenospe.addEventListener("click", function() {
    peatual = Math.max(0, peatual - 1);
    atualizarBarra(peatual, pemax, "barraPE", "pe");
});

varmaispe.addEventListener("click", function() {
    peatual = Math.min(pemax, peatual + 1);
    atualizarBarra(peatual, pemax, "barraPE", "pe");
});

// Rolagem de D20
let dado = Math.floor(Math.random() * 20) + 1;
let rolagem =document.getElementById("rolagem").textContent = dado;
let elementorolagem = document.getElementById("rolagem");

let rolar = document.getElementById("rolar");
rolar.addEventListener("click",function(){rolagem = Math.floor(Math.random() * 20) + 1; document.getElementById("rolagem").textContent = rolagem; elementorolagem.classList.remove("animar"); void elementorolagem.offsetWidth; elementorolagem.classList.add("animar");});

// Atributos do Marcado
let menosforca = document.getElementById("menosforca");
let maisforca = document.getElementById("maisforca");
let forcatual = parseInt(nomef); 
menosforca.addEventListener("click",function(){forcatual = forcatual - 1; document.getElementById("forca").textContent = forcatual;})
maisforca.addEventListener("click",function(){forcatual = forcatual + 1; document.getElementById("forca").textContent = forcatual;})

let menosagilidade = document.getElementById("menosagilidade");
let maisagilidade = document.getElementById("maisagilidade");
let agilidadeatual = parseInt(nomea);
menosagilidade.addEventListener("click",function(){agilidadeatual = agilidadeatual - 1; document.getElementById("agilidade").textContent = agilidadeatual;})
maisagilidade.addEventListener("click",function(){agilidadeatual = agilidadeatual + 1; document.getElementById("agilidade").textContent = agilidadeatual;})

let menosvigor = document.getElementById("menosvigor");
let maisvigor = document.getElementById("maisvigor");
let vigoratual = parseInt(nomev);  
menosvigor.addEventListener("click",function(){vigoratual = vigoratual - 1; document.getElementById("vigor").textContent = vigoratual;})
maisvigor.addEventListener("click",function(){vigoratual = vigoratual + 1; document.getElementById("vigor").textContent = vigoratual;})

let menosintelecto = document.getElementById("menosintelecto");
let maisintelecto = document.getElementById("maisintelecto");
let intelectoatual = parseInt(nomei);
menosintelecto.addEventListener("click",function(){intelectoatual = intelectoatual - 1; document.getElementById("intelecto").textContent = intelectoatual;})
maisintelecto.addEventListener("click",function(){intelectoatual = intelectoatual + 1; document.getElementById("intelecto").textContent = intelectoatual;})

let menospresenca = document.getElementById("menospresenca");
let maispresenca = document.getElementById("maispresenca");
let presencaatual = parseInt(nomep);
menospresenca.addEventListener("click",function(){presencaatual = presencaatual - 1; document.getElementById("presenca").textContent = presencaatual;})
maispresenca.addEventListener("click",function(){presencaatual = presencaatual + 1; document.getElementById("presenca").textContent = presencaatual;})


//rolaratributo
function rolarAtributo(atributo, idDados) {
    let quantidadeDados = atributo === 0 ? 2 : atributo;
    let dados = [];

    for (let i = 0; i < quantidadeDados; i++) {
        let dado = Math.floor(Math.random() * 20) + 1;
        dados.push(dado);
    }

    let resultado;

    if (atributo === 0) {
        resultado = Math.min(...dados);
    } else {
        resultado = Math.max(...dados);
    }

    document.getElementById(idDados).textContent = dados.join(" - ");
    elementorolagem.textContent = resultado;

    elementorolagem.classList.remove("animar");
    void elementorolagem.offsetWidth;
    elementorolagem.classList.add("animar");

    return resultado;
}

document.getElementById("rolarforca").addEventListener("click", function() {
    rolarAtributo(forcatual, "dadosforca");
});

document.getElementById("rolaragilidade").addEventListener("click", function() {
    rolarAtributo(agilidadeatual, "dadosagilidade");
});

document.getElementById("rolarvigor").addEventListener("click", function() {
    rolarAtributo(vigoratual, "dadosvigor");
});

document.getElementById("rolarintelecto").addEventListener("click", function() {
    rolarAtributo(intelectoatual, "dadosintelecto");
});

document.getElementById("rolarpresenca").addEventListener("click", function() {
    rolarAtributo(presencaatual, "dadospresenca");
});

function rolarPericia(nomePericia, atributo, idDados, idResultado) {
    let bonusSelecionado = document.querySelector(
        'input[name="' + nomePericia + '"]:checked'
    );

    let bonus = bonusSelecionado ? parseInt(bonusSelecionado.value) : 0;

    let resultadoDados = rolarAtributo(atributo, idDados);
    let resultadoFinal = resultadoDados + bonus;

    document.getElementById(idResultado).textContent =
        "Resultado Final: " + resultadoFinal;
}


//pericias
document.getElementById("rolaracrobacia").addEventListener("click", function() {
    rolarPericia("acrobacia", agilidadeatual, "dadosagilidade", "resultadoacrobacia");
});

document.getElementById("rolaradestramento").addEventListener("click", function() {
    rolarPericia("adestramento", presencaatual, "dadospresenca", "resultadoadestramento");
});

document.getElementById("rolarartes").addEventListener("click", function() {
    rolarPericia("artes", presencaatual, "dadospresenca", "resultadoartes");
});

document.getElementById("rolaratualidades").addEventListener("click", function() {
    rolarPericia("atualidades", intelectoatual, "dadosintelecto", "resultadoatualidades");
});

document.getElementById("rolarciencias").addEventListener("click", function() {
    rolarPericia("ciencias", intelectoatual, "dadosintelecto", "resultadociencias");
});

document.getElementById("rolarcrime").addEventListener("click", function() {
    rolarPericia("crime", agilidadeatual, "dadosagilidade", "resultadocrime");
});

document.getElementById("rolardiplomacia").addEventListener("click", function() {
    rolarPericia("diplomacia", presencaatual, "dadospresenca", "resultadodiplomacia");
});

document.getElementById("rolarenganacao").addEventListener("click", function() {
    rolarPericia("enganacao", presencaatual, "dadospresenca", "resultadoenganacao");
});

document.getElementById("rolarocultismo").addEventListener("click", function() {
    rolarPericia("ocultismo", intelectoatual, "dadosintelecto", "resultadoocultismo");
});

document.getElementById("rolaratletismo").addEventListener("click", function() {
    rolarPericia("atletismo", forcatual, "dadosforca", "resultadoatletismo");
});

document.getElementById("rolarintimidacao").addEventListener("click", function() {
    rolarPericia("intimidacao", presencaatual, "dadospresenca", "resultadointimidacao");
});

document.getElementById("rolarintuicao").addEventListener("click", function() {
    rolarPericia("intuicao", presencaatual, "dadospresenca", "resultadointuicao");
});

document.getElementById("rolarinvestigacao").addEventListener("click", function() {
    rolarPericia("investigacao", intelectoatual, "dadosintelecto", "resultadoinvestigacao");
});

document.getElementById("rolarmedicina").addEventListener("click", function() {
    rolarPericia("medicina", intelectoatual, "dadosintelecto", "resultadomedicina");
});

document.getElementById("rolarpercepcao").addEventListener("click", function() {
    rolarPericia("percepcao", presencaatual, "dadospresenca", "resultadopercepcao");
});

document.getElementById("rolarpontaria").addEventListener("click", function() {
    rolarPericia("pontaria", agilidadeatual, "dadosagilidade", "resultadopontaria");
});

document.getElementById("rolarprofissao").addEventListener("click", function() {
    rolarPericia("profissao", intelectoatual, "dadosintelecto", "resultadoprofissao");
});

document.getElementById("rolarreflexos").addEventListener("click", function() {
    rolarPericia("reflexos", agilidadeatual, "dadosagilidade", "resultadoreflexos");
});

document.getElementById("rolarreligião").addEventListener("click", function() {
    rolarPericia("religiao", presencaatual, "dadospresenca", "resultadoreligião");
});

document.getElementById("rolarsobrevivencia").addEventListener("click", function() {
    rolarPericia("sobrevivencia", intelectoatual, "dadosintelecto", "resultadosobrevivencia");
});

document.getElementById("rolartatica").addEventListener("click", function() {
    rolarPericia("tatica", intelectoatual, "dadosintelecto", "resultadotatica");
});

document.getElementById("rolartecnologia").addEventListener("click", function() {
    rolarPericia("tecnologia", intelectoatual, "dadosintelecto", "resultadotecnologia");
});

document.getElementById("rolarvontade").addEventListener("click", function() {
    rolarPericia("vontade", presencaatual, "dadospresenca", "resultadovontade");
});
document.getElementById("rolarluta").addEventListener("click", function() {
    rolarPericia("luta", forcatual, "dadosforca", "resultadoluta");
});

document.getElementById("rolarfortitude").addEventListener("click", function() {
    rolarPericia("fortitude", vigoratual, "dadosvigor", "resultadofortitude");
});

document.getElementById("rolarfurtividade").addEventListener("click", function() {
    rolarPericia("furtividade", agilidadeatual, "dadosagilidade", "resultadofurtividade");
});

document.getElementById("rolariniciativa").addEventListener("click", function() {
    rolarPericia("iniciativa", agilidadeatual, "dadosagilidade", "resultadoiniciativa");
});

document.getElementById("rolarpontaria").addEventListener("click", function() {
    rolarPericia("pontaria", agilidadeatual, "dadosagilidade", "resultadopontaria");
});

document.getElementById("rolarpilotagem").addEventListener("click", function() {
    rolarPericia("pilotagem", agilidadeatual, "dadosagilidade", "resultadopilotagem");
});

document.title = nome;

let calculopv = nomev + 13
