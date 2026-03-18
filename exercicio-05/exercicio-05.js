function dividirLucro(lucroTotal, quantidadeSocios = 3) {
    const valorPorSocio = lucroTotal / quantidadeSocios;

    return {
        lucroTotal: lucroTotal,
        quantidadeSocios: quantidadeSocios,
        valorPorSocio: valorPorSocio
    };
}

module.exports = dividirLucro;