const qualquer = "carro"

switch (qualquer) {
  case "maca":
  case "banana":
  case "uva":
    {
      console.log("comida.")
      break
    }
  case "gato":
  case "cavalo":
  case "cachorro":
    {
      console.log("animal.")
      break
    }
  case "bicicleta":
  case "moto":
  case "carro":
    {
      console.log("veiculo.")
      break
    }
  default:
    {
      console.log("nao reconhecido")
    }
}

const rl = require("node:readline");
const prompt = rl.createInterface({
  input: process.stdin,
  output: process.stdout
});

function mostrarMenu(){
console.log('----------------------')
console.log('         MENU         ')
console.log("[1] mostrar data atual")
console.log("[2] mostrar hora atual")
console.log('----------------------')
}


prompt.question("escolha uma opcao: ", (opcao) => {

  const dataAtual = new Date();
  const horaAtual = new Date();

  switch (opcao) {
    case "1": {
      const dia = dataAtual.getDate();
      const mes = dataAtual.getMonth();
      const ano = dataAtual.getFullYear();

      console.log(`Data atual: ${dia} / ${mes + 1} / ${ano}`);
      break;
    }
    case "2": {
      const hora = horaAtual.getHours();
      const minutos = horaAtual.getMinutes();
      const segundos = horaAtual.getSeconds();

      console.log(`Hora atual: ${hora} : ${minutos} : ${segundos}`);
      break;
    }
    case "0": {
        console.log("Fim do programa!");
        prompt.close();
        break;
      }
    default: {
      console.log("Opção inválida! Tente novamente.");
      mostrarMenu();
      break;
    }
  }

})