document.getElementById("rsvp-form").addEventListener("submit", async function(event) {
    event.preventDefault(); // Evita que a página recarregue

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const presenca = document.getElementById("presenca").value;

    const resposta = await fetch("http://localhost:3000/confirmar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email, presenca })
    });

    const resultado = await resposta.json();
    alert(resultado.mensagem); // Exibe a resposta do servidor

    const path = require("path");
console.log("Caminho do arquivo:", path.resolve(arquivoConvidados));

});
