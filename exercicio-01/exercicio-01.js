function calcularJurosCompostos(valorInicial, meses) {
    const taxa = 0.015;
    const valorFinalBruto = valorInicial * Math.pow((1 + taxa), meses);
    const valorFinal = parseFloat(valorFinalBruto.toFixed(2));
    const juros = parseFloat((valorFinal - valorInicial).toFixed(2));

    return {
        valorInicial: valorInicial,
        meses: meses,
        valorFinal: valorFinal,
        juros: juros
    };
}

module.exports = calcularJurosCompostos;

