function calcular(){
    const valor1 = parseFloat(document.getElementById('valor1').value);
    const valor2 = parseFloat(document.getElementById('valor2').value);
    let media = 0;

    media = (valor1 + valor2) / 2;

    if(media >= 6){
        document.getElementById('resultado').innerHTML = "Você foi aprovado com uma média: " + media;
    }else{
        document.getElementById('resultado').innerHTML = "Você foi reprovado com uma média: " + media;
    }
}