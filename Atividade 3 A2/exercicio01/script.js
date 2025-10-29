function calcularSalarioBruto(){
    const horastrabalhadas = parseFloat(document.getElementById('input1').value);
    const valordahora = parseFloat(document.getElementById('input2').value);

    let salarioBruto = horastrabalhadas * valordahora;

    if(salarioBruto <= 1000){
        inss = salarioBruto * 0.08;
    } else {
        inss = salarioBruto * 0.09;
    }

    if(salarioBruto <= 500){
        ir = salarioBruto * 0.0;
    } if(salarioBruto > 500 && salarioBruto <= 1000){
        ir = salarioBruto * 0.06;
    }else {
        ir = salarioBruto * 0.07;
    }

    let salarioLiquido = salarioBruto - (ir + inss);

    document.getElementById("resultado3").innerHTML = "O seu ir é: " + inss;
    document.getElementById("resultado2").innerHTML = "O seu ir é: " + ir;
    document.getElementById("resultado1").innerHTML = "O Seu salário líquido é: R$ " + salarioLiquido; 
}