    let contador = 0;

    while (contador <= 10) {

        if (contador == 5) {
            console.log("numero 5 encontrado");
            break
        }
        console.log(contador);
        contador++;

}

let numero = 0

while (numero < 5) {
    numero++;

    if (numero % 2 == 0) {
        console.log(numero + " par");
        continue
    }
    console.log(numero + " ímpar");
}