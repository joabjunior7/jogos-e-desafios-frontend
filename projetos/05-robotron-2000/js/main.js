const controles = document.querySelectorAll("[data-controle]");
const estatisticas = document.querySelectorAll("[data-estatistica]");
const roboImg = document.getElementById("robo");
const botoesCor = document.querySelectorAll(".btn-cor");

const pecas = {
    "bracos": {
        "forca": 29,
        "poder": 35,
        "energia": -21,
        "velocidade": -5
    },
    "blindagem": {
        "forca": 41,
        "poder": 20,
        "energia": 0,
        "velocidade": -20
    },
    "nucleos": {
        "forca": 0,
        "poder": 7,
        "energia": 48,
        "velocidade": -24
    },
    "pernas": {
        "forca": 27,
        "poder": 21,
        "energia": -32,
        "velocidade": 42
    },
    "foguetes": {
        "forca": 0,
        "poder": 28,
        "energia": 0,
        "velocidade": -2
    }
};

controles.forEach((elemento) => {
    elemento.addEventListener("click", (evento) => {
        const operacao = evento.target.dataset.controle;
        const peca = evento.target.dataset.peca;
        const controlePai = evento.target.parentNode;

        const alterou = manipulaDados(operacao, controlePai);
        if (alterou) {
            atualizaEstatisticas(peca, operacao);
        }
    });
});

function manipulaDados(operacao, controle) {
    const contador = controle.querySelector("[data-contador]");
    const valorAtual = parseInt(contador.value, 10);

    if (operacao === "+") {
        const novoValor = valorAtual + 1;
        contador.value = novoValor < 10 ? `0${novoValor}` : novoValor;
        return true;
    } else if (operacao === "-" && valorAtual > 0) {
        const novoValor = valorAtual - 1;
        contador.value = novoValor < 10 ? `0${novoValor}` : novoValor;
        return true;
    }
    return false;
}

function atualizaEstatisticas(peca, operacao) {
    estatisticas.forEach((elemento) => {
        const tipoEstatistica = elemento.dataset.estatistica;
        const valorAtual = parseInt(elemento.textContent, 10);
        const incremento = pecas[peca][tipoEstatistica];

        if (operacao === "+") {
            elemento.textContent = valorAtual + incremento;
        } else {
            elemento.textContent = valorAtual - incremento;
        }
    });
}

// Troca de skins do Robotron
botoesCor.forEach((btn) => {
    btn.addEventListener("click", () => {
        const cor = btn.dataset.cor;
        if (roboImg) {
            roboImg.src = `img/robotron-${cor}.png`;
        }
    });
});
