alert("Boas vindas ao jogo do número secreto");

let escolhaNumero = 0;

escolhaNumero = prompt ("Digite um número máximo para se adivinhar");

let numeroSecreto = parseInt(Math.random() * escolhaNumero + 1);

console.log(numeroSecreto);
let chute;
let tentativa = 1;

while (chute != numeroSecreto) {
    chute = prompt("Escolha um número entre 1 e " + escolhaNumero);

    if (chute == numeroSecreto) {
        break;

    } else {
        if (chute > numeroSecreto) {
            alert("O numero secreto é menor que " + chute);

        } else {
            alert("O numero secreto é maior que " + chute);
        }
        tentativa++;
        alert("Você errou!");
    }
}
let palavraTentativa = tentativa > 1 ? "tentativas" : "tentativa";

alert(`Você acertou o número secreto ${numeroSecreto} em ${tentativa} ${palavraTentativa}`);

// if (tentativa > 1) {
//     alert(`Você acertou o número secreto ${numeroSecreto} em ${tentativa} tentativas`);
// } else {

//     alert(`Você acertou o número secreto ${numeroSecreto} em ${tentativa} tentativa`);
// }

