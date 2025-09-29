let veiculo = "";
let tempoSelecionado = 0;
let valorPago = 0;

function registrarVeiculo() {
    veiculo = document.getElementById("modeloVeiculo").value;
    if (veiculo.trim() === "") {
        alert("Por favor, insira o modelo e a placa do veículo.");
    } else {
        alert("Veículo registrado: " + veiculo);
    }
}

function minutos() {
    tempoSelecionado = parseInt(document.getElementById("Minutos").value);
    document.getElementById("Tempo").innerHTML =
        `<span class="fake-button">Período: ${tempoSelecionado} minutos</span>`;
}


function pagar() {
    valorPago = parseFloat(document.getElementById("Valor").value);
    let preco = 0;

   
    if (tempoSelecionado === 30) {
        preco = 1.00;
    } else if (tempoSelecionado === 60) {
        preco = 1.75;
    } else if (tempoSelecionado === 120) {
        preco = 3.00;
    }

    if (valorPago < preco) {
        alert("Valor insuficiente! O valor necessário é R$ " + preco.toFixed(2));
    } else {
        let troco = valorPago - preco;
        document.getElementById("Troco").innerHTML =
            `<span class="fake-button">Troco: R$ ${troco.toFixed(2)}</span>`;
        alert("Pagamento realizado com sucesso!");
    }
}