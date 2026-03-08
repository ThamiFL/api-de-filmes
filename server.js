const express = require("express");
const app = express();

app.use(express.json()); 

app.get("/", (req, res) => {
  res.send("API de Filmes");
});


//Criando um mini banco de dados, array de objstos


const filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção",
  },
  {
    id: 2,
    titulo: "velozes e furiosos 5",
    genero: "ação",
  },
  {
    id: 3,
    titulo: "As branquelas",
    genero: "Comédia",
  },
  {
    id: 4,
    titulo: "O Poderoso Chefão ",
    genero: "Drama",
  },
  {
    id: 5,
    titulo: "missão impossive ",
    genero: "Ação",
  },
  { id: 6, titulo: "Até que a sorte nos separe", genero: "Comédia" },
  {
    id: 7,
    titulo: "Oblivion",
    genero: "Ficção",
  },
];


//Criando uma rota para mostrar os filmes
app.get("/filmes", (req, res) => {
  res.json(filmes);
});

//---------------Parâmetros de rotas

app.get("/filmes/:id", (req, res) => {
  const idQueFoiPegoNaUrl = Number(req.params.id);

  const filmeEncontrado = filmes.find(
    (filmes) => filmes.id === idQueFoiPegoNaUrl,
  );

  //retorne em formato JSON
  res.json(filmeEncontrado);
});

//------Cadastrando um novo filme

app.post("/filmes", (req, res) => {
  const novoFilme = {
    id: filmes.legth + 1,
    titulo: req.body.titulo,
    genero: req.body.genero,
  };

  filmes.push(novoFilme)
   res.send(`O Filme ${novoFilme.titulo} foi cadastrado com sucesso`);

});


// --------------------------------------------------
//BANCO DE DADOS FICTÍCIO (SÉRIES)
// --------------------------------------------------
const series = [
  {
    id: 1,
    titulo: "Stranger Things",
    genero: "Ficção Científica",
  },
  {
    id: 2,
    titulo: "Friends",
    genero: "Comédia",
  },
  {
    id: 3,
    titulo: "O Mentalista",
    genero: "Drama",
  },
];


//---------------ROTA SERIES

app.get("/series", (req,res) => {
  res.send(series)
});


// Rota POST

app.post("/series", (req,res) => {
const novaSerie = {
  id: series.legth +1,
  titulo: req.body.titulo,
  genero: req.body.genero
}


series.push(novaSerie);
res.send(`A série ${novaSerie.titulo} cadastrada com sucesso!`)

})


///////////////////////////////
//// CONFIGURAÇÃO DO SERVIDOR
/////////////////////////////

//Criação da porta, define onde o servidor vai rodar.

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http:localhost:${PORT}`);
});
