const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(cors());

const arquivoConvidados = "convidados.json";

// Rota para salvar a confirmação de presença
app.post("/confirmar", (req, res) => {
    const { nome, email, presenca } = req.body;

    const convidados = fs.existsSync(arquivoConvidados)
        ? JSON.parse(fs.readFileSync(arquivoConvidados))
        : [];

    convidados.push({ nome, email, presenca });

    fs.writeFileSync(arquivoConvidados, JSON.stringify(convidados, null, 2));

    res.json({ mensagem: "Presença confirmada com sucesso!" });
});

// Rota para listar os convidados confirmados
app.get("/convidados", (req, res) => {
    if (fs.existsSync(arquivoConvidados)) {
        const convidados = JSON.parse(fs.readFileSync(arquivoConvidados));
        res.json(convidados);
    } else {
        res.json([]);
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
