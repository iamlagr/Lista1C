function converterMoeda(valorUSD, cotacao) {
    const valorBRL = valorUSD * cotacao;

    return {
        valorUSD: valorUSD,
        cotacao: cotacao,
        valorBRL: valorBRL
    };
}

module.exports = converterMoeda;