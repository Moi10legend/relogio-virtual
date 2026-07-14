```css
top: 50%; left: 50%;  
transform: translate(-50%, -50%);  
z-index: 10;  
```

z-index: 10;: Controla a "profundidade" (eixo Z). Quem tem o número maior fica por cima. Como os ponteiros têm z-index de 1, 2 e 3, damos 10 para o pontinho para garantir que ele sempre fique por cima de todos os ponteiros, escondendo a base deles e dando o acabamento de um pino de metal.

Por que usamos px no relógio analógico então? Como o relógio é um componente muito específico (um círculo com ponteiros exatos), definir um tamanho fixo (ex: 200px por 200px) torna a matemática dos ponteiros mais previsível num primeiro momento. Mas, num projeto real, o ideal seria usar algo como width: 50vw; max-width: 300px; para ele crescer e encolher dependendo da tela!

```JS
switchBtn.addEventListener('click', () => {
    digitalClock.classList.toggle('hidden');
    analogClock.classList.toggle('hidden');
});
```

O .toggle() é como um interruptor de luz inteligente.A função classList.toggle('nome-da-classe') faz exatamente o seguinte:Ela olha para o elemento e pergunta: "Você já tem a classe 'hidden'?"Se SIM: Ela arranca a classe fora.Se NÃO: Ela adiciona a classe.No nosso HTML, o digital começa normal e o analógico começa com a classe hidden. Quando você clica:O digital não tinha hidden $\rightarrow$ o toggle adiciona (ele some).O analógico já tinha hidden $\rightarrow$ o toggle remove (ele aparece).