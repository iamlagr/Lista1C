/**
 * Calcula a velocidade média
 * @param {number} distanciaKm 
 * @param {number} tempo 
 * @param {string} unidadeTempo - "h" (padrão) ou "min"
 */
function calcularVelocidadeMedia(distanciaKm, tempo, unidadeTempo = "h") {
    let tempoHoras = tempo;

   
    if (unidadeTempo === "min") {
        tempoHoras = tempo / 60;
    }

    const velocidadeMedia = distanciaKm / tempoHoras;

    return {
        distanciaKm: distanciaKm,
        tempoHoras: Number(tempoHoras.toFixed(2)),
        velocidadeMedia: Number(velocidadeMedia.toFixed(2))
    };
}


function processarCalculo() {
    const dist = document.getElementById('distancia').value;
    const tempoVal = document.getElementById('tempo').value;
    const unid = document.getElementById('unidade').value;
    const resDiv = document.getElementById('resultado');

    if (dist > 0 && tempoVal > 0) {
        const dados = calcularVelocidadeMedia(Number(dist), Number(tempoVal), unid);
        
        resDiv.innerHTML = `
            <strong>Resumo da Rota:</strong><br>
            📏 Distância: ${dados.distanciaKm} km<br>
            ⏱️ Tempo: ${dados.tempoHoras} h<br>
            🚀 Velocidade Média: <strong>${dados.velocidadeMedia} km/h</strong>
        `;
    } else {
        resDiv.innerHTML = "⚠️ Preencha os dados corretamente.";
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = calcularVelocidadeMedia;
}