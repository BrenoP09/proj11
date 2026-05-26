const pessoas = []; 
for (let i = 0; i < 9; i++) {
    let nomeDigitado = prompt(`Digite o ${i + 1}º nome:`);
    let idadeDigitada = Number(prompt(`Digite a idade da ${i + 1}º pessoa:`));
    pessoas.push({
        Nome: nomeDigitado,
        Idade: idadeDigitada
    });
}
const menordeidade = pessoas.filter(p => p.Idade < 18);
const menoresnomes = menordeidade.map(p => ` ${p.Nome} : ${p.Idade} anos`);
alert(`Os menores de idades são ${menoresnomes}`);