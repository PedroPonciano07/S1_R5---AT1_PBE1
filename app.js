const express = require("express");
const app = express();
const PORT = 8081;


app.use(express.json());

app.post(`/soma`, (req, res) => {
    try {
        const { numUm, numDois, numTres } = req.body.soma
        console.log(numUm , numDois , numTres);
        res.status(201).json(`a soma e ${numUm + numDois + numTres}`)

    } catch (error) {
        console.error(`Erro:`, error);
        res.status(500).json({ errorMensage: error });
    }
})

app.listen(PORT, () => {
    console.log(`servidor rodando em localHost:${PORT}`)

})