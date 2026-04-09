
var notas = [];

function calcularMedia(){
    let soma = 0;
    let notasInput = document.getElementById("notas").value.split(",");

    for(let i = 0; i < notasInput.length; i++){
        notas[i] = +notasInput[i];
    }   

    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }

    let media = soma / notas.length;

    document.getElementById("media").innerHTML = media;

    if(media >= 8){
        document.getElementById("resultado").innerHTML = "Excelente";
    } else if(media >= 6 && media < 8){
        document.getElementById("resultado").innerHTML = "Satisfatório";
    } else {
        document.getElementById("resultado").innerHTML = "Precisa Melhorar";
    }
}

// let x = prompt("Digite sua idade: ")
// console.log(typeof x);