function acessarItem(botao) {
    let url = "https://www.vivara.com.br/anel-life-patuas-coracao-paz-e-amor-prata-cravejado-al00703200/p";
    window.open(url, "_blank"); // Abre em nova aba

    // Desativa os botões após o clique
    let card = botao.closest(".c-card");
    let botaoAcessar = card.querySelector(".acessar");
    let botaoReservar = card.querySelector(".reservar");

    botaoAcessar.disabled = true;
    botaoAcessar.classList.add("disabled");

    botaoReservar.disabled = true;
    botaoReservar.classList.add("disabled");
}

function reservarItem(botao, nomeItem) {
    let modal = document.getElementById("reservaModal");
    let mensagem = document.getElementById("mensagem-modal");

    mensagem.textContent = `O presente "${nomeItem}" foi reservado com sucesso!`;

    modal.style.display = "flex"; // Mostra o modal

    let card = botao.closest(".c-card");
    let botaoReservar = card.querySelector(".reservar");
    let botaoAcessar = card.querySelector(".acessar");

    botaoReservar.disabled = true;
    botaoReservar.classList.add("disabled");

    botaoAcessar.disabled = true;
    botaoAcessar.classList.add("disabled");
}

function fecharModal() {
    document.getElementById("reservaModal").style.display = "none";
}

// Fecha o modal ao clicar fora dele
window.onclick = function(event) {
    let modal = document.getElementById("reservaModal");
    if (event.target === modal) {
        fecharModal();
    }
};
