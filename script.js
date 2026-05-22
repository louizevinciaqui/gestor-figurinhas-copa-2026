function calcularPorcentagem(total, coladas) {

    let porcentagem = (coladas / total) * 100;

    return porcentagem.toFixed(2);
}


function calcularFaltantes(total, coladas) {

    let faltantes = total - coladas;

    return faltantes;
}


function gerarStatusMensagem(porcentagem) {

    if (porcentagem < 50) {

        return "O álbum está no início, bora trocar!";
    }

    else if (porcentagem >= 50 && porcentagem < 100) {

        return "Falta pouco! Mais da metade já foi!";
    }

    else {

        return "ÁLBUM COMPLETO! Você é um mestre colecionador!";
    }
}


function calcularCustoEstimado(faltantes) {

    let pacotesNecessarios = Math.ceil(faltantes / 7);

    let custo = pacotesNecessarios * 7;

    return custo;
}


function atualizarPainel() {

    let total = Number(document.getElementById("totalFigurinhas").value);

    let coladas = Number(document.getElementById("figurinhasColadas").value);

    let repetidas = Number(document.getElementById("figurinhasRepetidas").value);


    let porcentagem = calcularPorcentagem(total, coladas);

    let faltantes = calcularFaltantes(total, coladas);

    let mensagem = gerarStatusMensagem(porcentagem);

    let custoEstimado = calcularCustoEstimado(faltantes);


    document.getElementById("resultado").innerHTML = `

        <p><strong>Total de Figurinhas:</strong> ${total}</p>

        <p><strong>Figurinhas Coladas:</strong> ${coladas}</p>

        <p><strong>Figurinhas Repetidas:</strong> ${repetidas}</p>

        <p><strong>Porcentagem Completa:</strong> ${porcentagem}%</p>

        <p><strong>Figurinhas Faltantes:</strong> ${faltantes}</p>

        <p><strong>Status:</strong> ${mensagem}</p>

        <p><strong>Custo Estimado:</strong> R$ ${custoEstimado.toFixed(2)}</p>
    `;
}