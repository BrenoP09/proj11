const numeros = [];
    for (let i = 0; i < 8; i++) {
    let numerodigitado = prompt(`Digite o ${i + 1}º número:`);
    numeros.push(Number(numerodigitado));
}
let soma = 0
for ( let i = 0; i < numeros.length; i ++){
    soma=  soma + numeros[i];
}
const média = soma / numeros.length;
const maiorquemedia = numeros.filter(num => num >= média);
alert (`Números digitados que são maiores ou iguais à média: ${maiorquemedia}`);