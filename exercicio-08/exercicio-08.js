/**
 
 * @param {number} largura 
 * @param {number} comprimento 
 * @param {number} valorMetroQuadrado
 */
function calcularAreaTerreno(largura, comprimento, valorMetroQuadrado = 0) {
    const area = largura * comprimento;
    
    const resultado = {
        largura: largura,
        comprimento: comprimento,
        area: area
    };


    if (valorMetroQuadrado > 0) {
        resultado.valorMetroQuadrado = valorMetroQuadrado;
        resultado.valorTerreno = area * valorMetroQuadrado;
    }

    return resultado;
}


function calcularNoNavegador() {
    const larg = document.getElementById('largura').value;
    const comp = document.getElementById('comprimento').value;
    const vM2 = document.getElementById('valorM2').value;
    const divResultado = document.getElementById('resultado');

    if (larg > 0 && comp > 0) {
        const dados = calcularAreaTerreno(Number(larg), Number(comp), Number(vM2));
        
        let resposta = `
            <strong>Dimensões:</strong> ${dados.largura}m x ${dados.comprimento}m<br>
            <strong>Área Total:</strong> ${dados.area} m²
        `;

        if (dados.valorTerreno) {
           
            const precoFormatado = dados.valorTerreno.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            resposta += `<br><strong>Valor Estimado:</strong> ${precoFormatado}`;
        }

        divResultado.innerHTML = resposta;
    } else {
        divResultado.innerHTML = "⚠️ Por favor, insira a largura e o comprimento.";
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = calcularAreaTerreno;
}