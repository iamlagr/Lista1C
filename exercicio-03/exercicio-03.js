function calcularImposto(precoOriginal) {
    let percentualImposto;

    if (precoOriginal <= 50) {
        percentualImposto = 0.05;
    } else if (precoOriginal <= 100) {
        percentualImposto = 0.08;
    } else if (precoOriginal <= 500) {
        percentualImposto = 0.12;
    } else if (precoOriginal <= 1000) {
        percentualImposto = 0.15;
    } else {
        percentualImposto = 0.18;
    }

    const valorImposto = precoOriginal * percentualImposto;
    const precoFinal = precoOriginal + valorImposto;

    return {
        precoOriginal: precoOriginal,
        percentualImposto: percentualImposto,
        valorImposto: valorImposto,
        precoFinal: precoFinal
    };
}

module.exports = calcularImposto;