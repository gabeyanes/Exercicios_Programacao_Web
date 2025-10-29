
function calcularVelocidade(){
    const permitida = parseFloat(document.getElementById('permitida').value);
    const velocidade = parseFloat(document.getElementById('velocidade').value);
    
    let diferença = velocidade - permitida;

    if(diferença == 10){
        document.getElementById('resultado1').innerHTML = "A multa que você vai pagar é 50 reais";
    }else if(diferença >= 11 && diferença <= 30){
        document.getElementById('resultado1').innerHTML = "A multa que você vai pagar é 100 reais";
    }else if(diferença >= 31){
        document.getElementById('resultado1').innerHTML = "A multa que você vai pagar é 200 reais";
    }else {
        document.getElementById('resultado1').innerHTML = "Você não paga multa!";
    }
}