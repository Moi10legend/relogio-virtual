```css
top: 50%; left: 50%;  
transform: translate(-50%, -50%);  
z-index: 10;  
```

**top: 50%; left: 50%;**: Como o .dot é absolute, isso empurra a ponta superior esquerda do pontinho para o exato centro (50%) do relógio analógico. O problema é que isso deixa o pontinho torto, pendendo para a direita e para baixo, pois o centro dele não está alinhado com o centro do relógio.

**transform: translate(-50%, -50%);**: Aqui consertamos a tortura. O translate move o elemento com base no próprio tamanho dele. Ao dizer -50%, mandamos o pontinho voltar metade da sua própria largura para a esquerda e metade da sua própria altura para cima. Pronto: o centro perfeito!

**z-index: 10;**: Controla a "profundidade" (eixo Z). Quem tem o número maior fica por cima. Como os ponteiros têm z-index de 1, 2 e 3, damos 10 para o pontinho para garantir que ele sempre fique por cima de todos os ponteiros, escondendo a base deles e dando o acabamento de um pino de metal.

- **transform**: É uma propriedade poderosa que permite modificar a forma e a posição do elemento (girar, aumentar, distorcer e mover).

- **translate(X, Y)**: É uma função dentro do transform que move o elemento horizontalmente (X) e verticalmente (Y).

A Grande Diferença: Enquanto o top/left usam as medidas do elemento pai, o translate usa as medidas do próprio elemento. Então, translate(-50%, -50%) diz: "mova-se para a esquerda uma distância igual a 50% da sua própria largura, e suba uma distância igual a 50% da sua própria altura". Isso compensa o alinhamento das bordas e crava o verdadeiro centro do elemento no centro do pai.

Por que usamos px no relógio analógico então? Como o relógio é um componente muito específico (um círculo com ponteiros exatos), definir um tamanho fixo (ex: 200px por 200px) torna a matemática dos ponteiros mais previsível num primeiro momento. Mas, num projeto real, o ideal seria usar algo como width: 50vw; max-width: 300px; para ele crescer e encolher dependendo da tela!

```JS
switchBtn.addEventListener('click', () => {
    digitalClock.classList.toggle('hidden');
    analogClock.classList.toggle('hidden');
});
```

**O .toggle()** é como um interruptor de luz inteligente.A função classList.toggle('nome-da-classe') faz exatamente o seguinte:Ela olha para o elemento e pergunta: "Você já tem a classe 'hidden'?"Se SIM: Ela arranca a classe fora.Se NÃO: Ela adiciona a classe.No nosso HTML, o digital começa normal e o analógico começa com a classe hidden. Quando você clica:O digital não tinha hidden $\rightarrow$ o toggle adiciona (ele some).O analógico já tinha hidden $\rightarrow$ o toggle remove (ele aparece).

**transform-origin** (O Ponto de Eixo)
Quando você manda um elemento girar (transform: rotate()), o CSS precisa saber: "Em volta de qual ponto eu devo girar?". Esse é o transform-origin.

Por padrão, o eixo de rotação fica no centro exato do elemento (transform-origin: center).

```CSS
.hand {
    position: absolute;
    bottom: 50%;
    left: 50%;
    transform-origin: bottom; /* Gira a partir da base do ponteiro */
    background: var(--main-color);
    border-radius: 10px;
}
```

No nosso relógio analógico: Nós dissemos que a base do ponteiro ficaria no centro (bottom: 50%). Se a gente deixasse o transform-origin no meio, o ponteiro giraria como a hélice de um avião. Como mudamos para transform-origin: bottom; (ou a parte inferior do elemento), ele passou a girar igual ao ponteiro de um relógio real, fixado pela base.