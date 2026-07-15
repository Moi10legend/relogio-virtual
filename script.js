const digitalClock = document.getElementById('digital-clock');
const analogClock = document.getElementById('analog-clock');
const switchBtn = document.getElementById('switchButton');
const themeBtn = document.getElementById('themeButton');
const soundBtn = document.getElementById('soundButton');

let soundEnabled = false;
// Cria o objeto de áudio do JavaScript
const tickSound = new Audio('tic.m4a'); 
// Dica: garanta que o áudio seja bem curto (menos de 1 segundo)

// Contexto de Áudio (Web Audio API) para gerar o "tic-tac" sem precisar baixar MP3
// const AudioContext = window.AudioContext || window.webkitAudioContext;
// const audioCtx = new AudioContext()

function updateClock(){
    const now = new Date

    // --- Lógica digital ---
    let h = now.getHours()
    let m = now.getMinutes()
    let s = now.getSeconds()

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    document.getElementById("hours").innerText = h
    document.getElementById("minutes").innerText = m
    document.getElementById("seconds").innerText = s

    // --- Lógica Analógica ---
    const sDeg = s * 6;
    const mDeg = m * 6;
    const hDeg = (h * 30) + (m / 2);

    document.getElementById("second-hand").style.transform = `translateX(-50%) rotate(${sDeg}deg)`;
    document.getElementById("minute-hand").style.transform = `translateX(-50%) rotate(${mDeg}deg)`;
    document.getElementById("hour-hand").style.transform = `translateX(-50%) rotate(${hDeg}deg)`;

    const options = {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'};
    document.getElementById("full-date").innerText = now.toLocaleDateString("pt-br", options)
}


//Função de click com o som vindo do contexto do navegador
// function playTick() {
//     if (!soundEnabled) return;
            
//     // Retoma o contexto de áudio se o navegador tiver bloqueado inicialmente
//     if (audioCtx.state === 'suspended') {
//         audioCtx.resume();
//     }

//     const osc = audioCtx.createOscillator();
//     const gainNode = audioCtx.createGain();

//     osc.connect(gainNode);
//     gainNode.connect(audioCtx.destination);

//     // Configurando um som curto e agudo de "tic"
//     osc.type = 'sine';
//     osc.frequency.setValueAtTime(1000, audioCtx.currentTime); 
//     osc.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
            
//     // Controle de volume rápido para soar como um estalo
//     gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
//     gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);

//     osc.start(audioCtx.currentTime);
//     osc.stop(audioCtx.currentTime + 0.05);
// }

function createClockFace() {
    // 1. Criando os 60 tracinhos (minutos/segundos)
    for (let i = 0; i < 60; i++) {
        const mark = document.createElement('div');
        mark.classList.add('mark');
        
        // Se for múltiplo de 5, é a posição de uma hora (fica mais grosso)
        if (i % 5 === 0) {
            mark.classList.add('hour-mark');
        }
        
        // Gira o tracinho e empurra ele 90px para a borda
        mark.style.transform = `translate(-50%, -50%) rotate(${i * 6}deg) translateY(-90px)`;
        analogClock.appendChild(mark);
    }

    // 2. Criando os 12 números
    for (let i = 1; i <= 12; i++) {
        const numberContainer = document.createElement('div');
        numberContainer.classList.add('number');
        
        // Gira para a posição da hora (i * 30 graus) e empurra 65px (um pouco antes dos tracinhos)
        numberContainer.style.transform = `translate(-50%, -50%) rotate(${i * 30}deg) translateY(-65px)`;
        
        // Cria o número em si
        const num = document.createElement('span');
        num.innerText = i;
        
        // Truque de mestre: desfaz a rotação para o número não ficar de cabeça para baixo!
        num.style.transform = `rotate(-${i * 30}deg)`;
        
        numberContainer.appendChild(num);
        analogClock.appendChild(numberContainer);
    }
}

soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled; // Inverte o estado
    
    if (soundEnabled) {
        soundBtn.innerText = "Desligar Som 🔊";
        // Toca uma vez imediatamente para o usuário saber que funcionou
        // tickSound.play().catch(e => console.log("Erro ao reproduzir áudio:", e)); 
    } else {
        soundBtn.innerText = "Ligar Som 🔇";
    }
});

switchBtn.addEventListener('click', () => {
    digitalClock.classList.toggle('hidden');
    analogClock.classList.toggle('hidden');
});

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

createClockFace()
setInterval(() => {
    updateClock()

    if (soundEnabled) {
        // Volta o áudio pro começo caso o arquivo seja maior que 1 segundo
        tickSound.currentTime = 0; 
        tickSound.play().catch(e => console.log("Aguardando interação", e));
        }
    }
, 1000)
updateClock()