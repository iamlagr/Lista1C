/**
 * Converte temperaturas entre Celsius e Fahrenheit
 * @param {number} valor - O valor numérico da temperatura
 * @param {string} tipo - "CtoF" (Celsius para Fah) ou "FtoC" (Fah para Celsius)
 */
function converterTemperatura(valor, tipo) {
    let celsius, fahrenheit;

    if (tipo === "CtoF") {
        celsius = valor;
        fahrenheit = (valor * 9/5) + 32;
    } else if (tipo === "FtoC") {
        fahrenheit = valor;
        celsius = (valor - 32) * 5/9;
    }

    return {
        celsius: Number(celsius.toFixed(2)),
        fahrenheit: Number(fahrenheit.toFixed(2))
    };
}


function realizarConversao() {
    const tempInput = document.getElementById('temperatura').value;
    const tipoConversao = document.getElementById('tipo').value;
    const display = document.getElementById('resultado');

    if (tempInput !== "") {
        const resultado = converterTemperatura(Number(tempInput), tipoConversao);
        
        display.innerHTML = `
            🌡️ <strong>Resultado:</strong><br>
            Celsius: ${resultado.celsius}°C<br>
            Fahrenheit: ${resultado.fahrenheit}°F
        `;
    } else {
        display.innerHTML = "⚠️ Insira um valor para converter.";
    }
}


if (typeof module !== 'undefined' && module.exports) {
    module.exports = converterTemperatura;
}