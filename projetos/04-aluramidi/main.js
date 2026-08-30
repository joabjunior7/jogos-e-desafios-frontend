function tocaSom(seletorAudio) {
    const elemento = document.querySelector(seletorAudio);

    if (elemento && elemento.localName === 'audio') {
        elemento.currentTime = 0;
        elemento.play().catch(() => {
            // Tratamento para políticas de autoplay de navegadores
        });
    } else {
        console.warn('Elemento de áudio não encontrado para o seletor:', seletorAudio);
    }
}

const listaDeTeclas = document.querySelectorAll('.tecla');

listaDeTeclas.forEach((tecla) => {
    const instrumento = tecla.classList[1];
    const idAudio = `#som_${instrumento}`;

    tecla.onclick = () => {
        tocaSom(idAudio);
    };

    tecla.onkeydown = (evento) => {
        if (evento.code === 'Space' || evento.code === 'Enter') {
            tecla.classList.add('ativa');
        }
    };

    tecla.onkeyup = () => {
        tecla.classList.remove('ativa');
    };
});
