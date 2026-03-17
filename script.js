const alturaSimbolo = 100;
const totalSimbolos = 5;

function jogar() {
    const reels = [
        document.getElementById('reel1'),
        document.getElementById('reel2'),
        document.getElementById('reel3')
    ];
    const btn = document.getElementById('spin-button');
    const msg = document.getElementById('mensagem');

    // Desabilita botão e reseta mensagem
    btn.disabled = true;
    msg.innerText = "Girando...";
    msg.style.color = "#ffd700";

    // Inicia a animação em todos os rolos
    reels.forEach(r => {
        r.classList.remove('animar-veloz');
        r.style.backgroundPosition = "0 0";
        void r.offsetWidth; // Força o reset da animação no navegador
        r.classList.add('animar-veloz');
    });

    // Define a parada de cada rolo com atraso (delay)
    reels.forEach((reel, index) => {
        setTimeout(() => {
            reel.classList.remove('animar-veloz');
            
            const indiceSorteado = Math.floor(Math.random() * totalSimbolos);
            const posicaoFinal = -(indiceSorteado * alturaSimbolo);
            
            reel.style.backgroundPosition = `0 ${posicaoFinal}px`;
            reel.dataset.resultado = indiceSorteado;

            // Se for o último rolo, verifica se ganhou
            if (index === reels.length - 1) {
                setTimeout(() => verificarVitoria(btn, msg), 500);
            }
        }, 2000 + (index * 600)); // Rolo 1: 2s, Rolo 2: 2.6s, Rolo 3: 3.2s
    });
}

function verificarVitoria(btn, msg) {
    const r1 = document.getElementById('reel1').dataset.resultado;
    const r2 = document.getElementById('reel2').dataset.resultado;
    const r3 = document.getElementById('reel3').dataset.resultado;

    if (r1 === r2 && r2 === r3) {
        msg.innerText = "🏆 JACKPOT! 🏆";
        msg.style.color = "#00ff88";
    } else {
        msg.innerText = "Tente novamente.";
        msg.style.color = "#e0e0e0";
    }
    btn.disabled = false;
}