const prompt = require('prompt-sync')();



let nome = prompt("Digite seu nome: ")

console.log(`olá! ${nome}! seja bem-vindo(a)!`)

let nascimento = prompt("Digite o ano que você nasceu: ")

function calcularIdade(anoNascimento) {

    let anoAtual = new Date().getFullYear();

    let idade = anoAtual - anoNascimento;
    return idade
}

let idade = calcularIdade(nascimento)

console.log(`${nome} você tem ${idade} anos`)


