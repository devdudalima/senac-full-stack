function calcularMedia (n1, n2, n3) {
    let valorMedia = (n1 + n2 + n3)/3
    return valorMedia
}

function verificarMedia (media) {

    if (media >= 7) {
        return "aprovado!"
    } else if (media >= 5) {
        return "recuperação!"
    } else {
        return "reprovado!"
    }
}

let media = calcularMedia(6,7,8)

console.log(verificarMedia(media))