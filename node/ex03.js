function encontrarMaior (a, b, c) {

    let maior = a;

    if (b > maior) {
        maior = b
    }
    
    if (c > maior) {
        maior = c
    }

    return maior
}

// let resultado = encontrarMaior (19, 32, 89)

// console.log("o maior numero é " + resultado)