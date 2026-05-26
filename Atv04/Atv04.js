const vetor1 = [];
const vetor2 = [];
const resultadoIntersecao = [];

for (let i = 0; i < 5; i++) {
    vetor1.push(Number(prompt(`Vetor 1 - Digite o ${i + 1}º número:`)));
}

for (let i = 0; i < 5; i++) {
    vetor2.push(Number(prompt(`Vetor 2 - Digite o ${i + 1}º número:`)));
}

for (let i = 0; i < vetor1.length; i++) {
    let num = vetor1[i];
    if (vetor2.includes(num) && !resultadoIntersecao.includes(num)) {
        resultadoIntersecao.push(num);
    }
}

alert(`Vetor 1: [${vetor1}]\nVetor 2: [${vetor2}]\nResultado: [${resultadoIntersecao}]`);