const prompt = require('prompt-sync')();

let preco = Number(prompt("digite o valor da sua compra: "));
let desconto = Number(15);
let preco_final = preco - desconto
console.log("R$"+preco_final)