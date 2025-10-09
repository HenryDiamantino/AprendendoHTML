function calcular() {
    let body = document.body;
    let peso = Number(document.getElementById("peso").value);
    let alt = Number(document.getElementById("altura").value);
    let res = document.getElementById("resultado");
    let azul = "rgb(70, 231, 231)";
    let verde = "rgb(6, 255, 44)";
    let rosa = "rgb(255, 0, 251)";
    let amarelo = "rgb(242, 255, 0)";
    let vermelho = "rgb(255, 0, 0)";
    let azulE = "rgb(0, 26, 255)";

    let imc = peso / (alt**2);

    if (imc < 18.5) {
        res.innerText = "IMC: " + imc.toFixed(2) + " - Abaixo do peso";
        body.style.backgroundColor = `${azul}`;
    } else if (imc < 25) {
        res.innerText = "IMC: " + imc.toFixed(2) + " - Peso normal";
        body.style.backgroundColor = `${verde}`;
    } else if (imc < 30) {
        res.innerText = "IMC: " + imc.toFixed(2) + " - Sobrepeso";
        body.style.backgroundColor = `${rosa}`;
    } else if (imc < 35) {
        res.innerText = "IMC: " + imc.toFixed(2) + " - Obesidade Grau I";
        body.style.backgroundColor = `${amarelo}`;
    } else if (imc < 40) {
        res.innerText = "IMC: " + imc.toFixed(2) + " - Obesidade Grau II";
        body.style.backgroundColor = `${vermelho}`;
    } else {
        res.innerText = "IMC: " + imc.toFixed(2) + " - Obesidade Grau III";
        body.style.backgroundColor = `${azulE}`;
    } if (!peso || !alt) {
        res.innerText = "Coloque algo nas caixas de texto!"
    }
    }



































// let resposta = document.getElementById("r");
// let body = document.getElementById("body");
// let salmon = "#fecedf";
// let verde = "#c8ffd2";
// let azul = "#6E42FF";
// const a = 10, b = 20, c = 30;
// let soma = a + b + c;
// let media = soma/3;






// resposta.addEventListener("click", ()=>{
//     if(media < 50){
//         resposta.innerHTML = `A soma de ${a} + ${b} + ${c} = ${soma} <br> E a média é: ${media.toFixed(2)} <br> É menor que 50.`;
//         body.style.backgroundColor = `${azul}`
//     }else{
//         resposta.innerHTML = `A soma de ${a} + ${b} + ${c} = ${soma} <br> E a média é: ${media.toFixed(2)} <br> É maior que 50.`;
//         body.style.backgroundColor = `${verde}`
//     }
// });