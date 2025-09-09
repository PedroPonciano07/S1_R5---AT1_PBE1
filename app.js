const express = require(express);
const app = express();
const PORT = 8081;

app.use(express.json());

app.post(`/login`, (req, res) => {
    try {

        const { usuario, senha } = req.body;
        if (usuario != "pedro" || senha != "pedro12345678") {
            return res.status(400).json({ message: `senha ou usuario incorreto`})
        }
        return res.status(201).json({ message: `Usuario e senha corretos!` });

    } catch (error) {
        console.error(`Erro:`, erro);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
console.log(`servidor rodando em localhost:${PORT}`);
})