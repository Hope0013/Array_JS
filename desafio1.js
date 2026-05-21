var prompt = require("prompt-sync")();

let arrayNotas = [];
let continuarSistema = true; 

while (continuarSistema) {
  console.log("===Calculadora de Média===");
  console.log("|1. Adicionar Notas       |");
  console.log("|2. Conferir Média        |");
  console.log("|3. Sair                  |");
  console.log("==========================");

  let operacao = prompt("Escolha a Operação: ");

  switch (operacao) {
    case "1":
      let adicionarMais;
      do {
        let nota = Number(prompt("Digite a Nota: "));

        arrayNotas.push(nota);

        adicionarMais = prompt("Deseja adicionar mais uma nota? S ou N: ").toUpperCase();
      } while (adicionarMais === "S");
      break;

    case "2":
      if (arrayNotas.length > 0) {
        let soma = 0;
        for (let i = 0; i < arrayNotas.length; i++) {
          soma = soma + arrayNotas[i];
        }
        
        let media = soma / arrayNotas.length;
        console.log("\n----------------------------");
        console.log("Notas: "+ arrayNotas);
        console.log("A média das notas é: " + media);
        console.log("----------------------------");
      } else {
        console.log("\nNenhuma nota cadastrada ainda.");
      }
      break;

    case "3":
      console.log("Saindo...");
      continuarSistema = false; // Quebra o loop principal
      break;

    default:
      console.log("Opção inválida! Tente novamente.");
      break;
  }
}
