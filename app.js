const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/mensagem`, (req, res) => {
    try {
        const { mensagem } = req.body;
        console.log(mensagem.nome, mensagem.idade, mensagem.time);
        res.status(201).json(` ola ${mensagem.nome}, voce tem ${mensagem.idade} anos, torce para o ${mensagem.time}`);

    } catch (error) {
        console.error(`Erro:`, erro);
        res.status(500).json({ errorMensage: error });
    }
})

app.listen(PORT, () => {
    console.log(`servidor rodando em localHost:${PORT}`)

})