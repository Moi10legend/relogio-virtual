const digitalClock = document.getElementById('digital-clock');
const analogClock = document.getElementById('analog-clock');
const switchBtn = document.getElementById('switchButton');
const themeBtn = document.getElementById('themeButton');
const soundBtn = document.getElementById('soundButton');

//let soundEnabled = false;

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

switchBtn.addEventListener('click', () => {
    digitalClock.classList.toggle('hidden');
    analogClock.classList.toggle('hidden');
});

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

// soundBtn.addEventListener('click', () => {
//             soundEnabled = !soundEnabled;
//             if (soundEnabled) {
//                 soundBtn.innerText = "Desligar Som 🔊";
//                 // Inicia o contexto de áudio em interações de clique do usuário
//                 if (audioCtx.state === 'suspended') audioCtx.resume();
//             } else {
//                 soundBtn.innerText = "Ligar Som 🔇";
//             }
//         });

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

createClockFace()
setInterval(updateClock, 1000)
updateClock()