const form = document.querySelector(".form");
const input = document.querySelector(".input__search");
const imagem = document.querySelector(".personagem__imagem");
const nome = document.querySelector(".personagem__nome");
const filmes = document.querySelector(".personagem__filmes");
const aleatorio = document.querySelector(".aleatorio");

async function carregarDados() {

    const resposta = await fetch("monsterhigh.json");

    const dados = await resposta.json();

    return dados;
}

async function pesquisarPersonagem(nomeDigitado) {

    const personagens = await carregarDados();

    return personagens.find(
        personagem =>
        personagem.nome.toLowerCase() ===
        nomeDigitado.toLowerCase()
    );
}

function mostrarPersonagem(personagem) {

    console.log(personagem);

    imagem.src = personagem.imagem;

    nome.innerHTML = personagem.nome;

    filmes.innerHTML = personagem.filmes
        .map(filme => `<li>${filme}</li>`)
        .join("");
}

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const personagem = await pesquisarPersonagem(
        input.value
    );

    if (personagem) {

        mostrarPersonagem(personagem);

    } else {

        nome.innerHTML = "Personagem não encontrado";

        filmes.innerHTML = "";

        imagem.src = "";
    }

});

aleatorio.addEventListener("click", async () => {

    const personagens = await carregarDados();

    const indice = Math.floor(
        Math.random() * personagens.length
    );

    mostrarPersonagem(personagens[indice]);

});