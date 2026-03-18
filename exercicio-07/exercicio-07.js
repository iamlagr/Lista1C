/**
 * Calcula o consumo médio e a autonomia estimada
 * @param {number} distanciaKm - Distância percorrida
 * @param {number} combustivelLitros - Litros gastos
 * @param {number} combustivelExtra - (Opcional) Litros para estimar autonomia
 */
function calcularConsumo(distanciaKm, combustivelLitros, combustivelExtra = 0) {
    const consumoMedio = distanciaKm / combustivelLitros;
    
    const resultado = {
        distanciaKm: distanciaKm,
        combustivelLitros: combustivelLitros,
        consumoMedio: Number(consumoMedio.toFixed(2))
    };

    // Desafio adicional: Estimativa de autonomia
    if (combustivelExtra > 0) {
        resultado.autonomiaEstimada = Number((consumoMedio * combustivelExtra).toFixed(2));
    }

    return resultado;
}

// Função para a Interface Web
function realizarCalculoWeb() {
    const km = document.getElementById('distancia').value;
    const litros = document.getElementById('litros').value;
    const extra = document.getElementById('extra').value;
    const display = document.getElementById('resultado');

    if (km > 0 && litros > 0) {
        const dados = calcularConsumo(Number(km), Number(litros), Number(extra));
        
        let htmlRes = `
            <strong>Resultados:</strong><br>
            🚗 Distância: ${dados.distanciaKm} km<br>
            ⛽ Consumo: ${dados.consumoMedio} km/L
        `;

        if (dados.autonomiaEstimada) {
            htmlRes += `<br>🔮 Autonomia com ${extra}L: ${dados.autonomiaEstimada} km`;
        }

        display.innerHTML = htmlRes;
    } else {
        display.innerHTML = "⚠️ Preencha os valores de distância e combustível.";
    }
}

// Exportação para o Teste (Node.js) sem quebrar o Navegador
if (typeof module !== 'undefined' && module.exports) {
    module.exports = calcularConsumo;
}