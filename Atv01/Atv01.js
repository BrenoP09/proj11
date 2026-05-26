const nomes = [{Nome: prompt("Digite o Primeiro nome:")}, 
    {Nome: prompt("Digite o Segundo nome:")},
{Nome: prompt("Digite o Terceiro nome:")},
{Nome: prompt("Digite o Quarto nome:")},
{Nome: prompt("Digite o Quinto nome:")},
{Nome: prompt("Digite o Sexto nome:")},
{Nome: prompt("Digite o Sétimo nome:")}];
const ordeminvertida = nomes.map(objeto => objeto.Nome).reverse();
alert(ordeminvertida);