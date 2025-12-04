function calcularNIS() {
    const i = parseFloat(document.getElementById("Intensidad_sonora").value);
    const resultado = document.getElementById("resultado");

    const i0 = 1e-12; // Intensidad de referencia

    // Validación correcta
    if (isNaN(i) || i < i0 || i > 1) {
        resultado.textContent = "Por favor, ingrese un valor válido (entre 1e-12 y 1)";
        return;
    }

    // Cálculo correcto
    const nis = 10 * Math.log10(i / i0);

    resultado.textContent = `El nivel de Intensidad sonora es: ${nis.toFixed(2)} dB`;
}
