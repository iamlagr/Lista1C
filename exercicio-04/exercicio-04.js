function calcularVendaComFrete(valorProdutos) {
    let frete = 20.00;

    if (valorProdutos > 200) {
        frete = 0;
    }

    const valorTotal = valorProdutos + frete;

    return {
        valorProdutos: valorProdutos,
        frete: frete,
        valorTotal: valorTotal
    };
}

module.exports = calcularVendaComFrete;