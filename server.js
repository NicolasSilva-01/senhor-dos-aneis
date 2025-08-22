import express from "express";
import personagens from "./src/data/personagens.js";

const app = express();
app.use(express.json());
const serverPort = 3003;

app.get("/", (req, res) => {
    res.send("servidor funcionando...");
})
app.get("/personagens", (req ,res) => {
    res.json(personagens);
})
app.get("/personagens/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const personagem = personagens.find(p => p.id === id);

     if(personagem) {
        res.status(200).json(personagem);
    } else {
        res.status(404).json({
            mensagem: "personagem nao encontrado(a)!"
        })
    }
})
app.get("/personagens/nome/:nome", (req, res) => {
    let nome = req.params.nome;
    nome = nome.toLowerCase();

     const nomesFiltrados = personagens.filter(p => p.nome.toLowerCase().includes(nome));

    if(nomesFiltrados) {
        res.status(200).json(nomesFiltrados);
    } else {
        res.status(404).json({
            mensagem: "personagens não encontrado!"
        })
    }
})
app.get("/personagens/vivos", (req, res) => {
    const personagensVivos = personagens.filter(p => p.vivo === true);

    if(personagensVivos){
        res.status(200).json(personagensVivos);
    } else {
        res.status(404).json({
            mensagem:"Não há personagens vivos!"
        })
    }
})




app.listen(serverPort, () => {
    console.log("Servidor esta rodando...");

})


