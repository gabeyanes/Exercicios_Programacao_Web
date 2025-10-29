function calcular(){
    const letraValorA = parseFloat(document.getElementById('letraa').value);
    const letraValorB = parseFloat(document.getElementById('letrab').value);
    const letraValorX = parseFloat(document.getElementById('letrax').value);
    let letraC = 0;

    if(letraValorX >= 10){
        letraC = letraValorA + letraValorB;
        document.getElementById('resultado1').innerHTML = "o valor dessa equação " + letraC;
    }else{
        letraC = letraValorA - letraValorB;
        document.getElementById('resultado1').innerHTML = "o valor dessa equação " + letraC;
    }
}