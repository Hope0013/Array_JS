// Operações Avançadas de Array

let valores = [10, 20, 30, 40, 50];

// map => Criação de novos valores de um array
let valoresDobro = valores.map(x => x*2);
console.log(valoresDobro);

// Filter => filtragem de dados de um array
let valoresFilter = valores.filter(x => x>25);
console.log(valoresFilter);

// Reduce => Transforma um array em variável simples
let soma = valores.reduce((soma, e) => soma+e);
console.log(soma);

// Sort => Ordenação de array
let aleatorio = [7, 4, 2, 9, 1, 5, 8, 6, 3];
console.log(aleatorio);
let ordenado = aleatorio.sort();
console.log(ordenado)