function calcularTempoProducao(quantidadePecas, maquinas) {
    const producaoPorHoraMaquina = 15;
    const producaoPorHoraTotal = producaoPorHoraMaquina * maquinas;
    let horasNecessarias = quantidadePecas / producaoPorHoraTotal;
    
    horasNecessarias = Number(horasNecessarias.toFixed(2));

    return {
        quantidadePecas: quantidadePecas,
        maquinas: maquinas,
        producaoPorHoraTotal: producaoPorHoraTotal,
        horasNecessarias: horasNecessarias
    };
}

function executarCalculo() {
    
    const inputPecas = document.getElementById('pecas').value;
    const inputMaquinas = document.getElementById('maquinas').value;
    const campoResultado = document.getElementById('resultado');

    
    if (inputPecas === "" || inputPecas <= 0) {
        campoResultado.innerHTML = "⚠️ Por favor, informe a quantidade de peças.";
        return;
    }
    const resultado = calcularTempoProducao(Number(inputPecas), Number(inputMaquinas));

   
    campoResultado.innerHTML = `
        <strong>Relatório de Produção:</strong><br>
        📦 Quantidade: ${resultado.quantidadePecas} peças<br>
        ⚙️ Máquinas: ${resultado.maquinas}<br>
        ⏳ Tempo estimado: <strong>${resultado.horasNecessarias} horas</strong>
    `;
}
if (typeof module !== 'undefined' && module.exports) {
    module.exports = calcularTempoProducao;
}