function calcularFrecuenciaAngular(){
    const f = parseFloat(document.getElementById("frecuencia").value);
    const resultado = document.getElementById("resultado");

    if(isNaN(f)|| f < 0){
        resultado.textContent = "Por favor, ingrese un valor válido";
        return;
    }

    const w = 2 * Math.PI * f;
    resultado.textContent = `La frecuencia angular es: ${w.toFixed(2)} rad/s`;
}