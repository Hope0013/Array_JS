// Declaração de um array
let array = []; // Array dinâmico

// Tipos de arrays
let arrayNumerico = [1,2,3,4,5,6,7,8,9];
let arrayTexto = ["Sapato", "Chinelo", "Tamanco"];
let arrayMisto = [1, "José", true]

// Tamanho do array
console.log(arrayNumerico.length); //9

// Acessar a posição de um array
console.log(arrayTexto[1]); // Chinelo

// Adicionar elementos no array (Push | Unshift)

arrayTexto.push("Tênis");
console.log(arrayTexto);

arrayTexto.unshift("Sandália");
console.log(arrayTexto)

// Trocando o elemento de posição
arrayTexto[2] = "Crocs";
console.log(arrayTexto)

// Remover Elemento (Shift | Pop)
arrayTexto.shift();
console.log(arrayTexto);

arrayTexto.pop();
console.log(arrayTexto);

// Laços de Repetição

// Percorrer um array com for
for(let i=0; i < arrayNumerico.length; i++){
    console.log(`indice[${i}] = ${arrayNumerico[i]}`);
}

//foreach (para cada elemento do array) => Só pode ser usada em um array

arrayMisto.forEach(e => {
    console.log(e);
})

// Métodos úteis de arrays

// IndexOf
console.log(arrayNumerico.indexOf(5));
console.log(arrayNumerico.indexOf(10));

// Remover elementos de uma posição

// Splice
arrayMisto.splice(2,1);
console.log(arrayMisto);

