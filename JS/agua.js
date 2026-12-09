
// ELEMENTOS DO HTML

const container = document.getElementById("pokemon-container");

const mensagem = document.getElementById("mensagem");


// LISTA DE POKÉMON DO TIPO ÁGUA

const pokemonAgua = [
    "squirtle",
    "wartortle",
    "blastoise",
    "psyduck",
    "golduck",
    "lapras"
    
];


// FUNÇÃO PARA BUSCAR OS POKÉMON NA API

async function buscarPokemon(nome) {

    const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nome}`
    );

    if (!resposta.ok) {
        throw new Error("Erro ao buscar Pokémon.");
    }

    return await resposta.json();

}


// FUNÇÃO PARA CRIAR AS CARTAS

function criarCarta(pokemon) {

    // NÚMERO DO POKÉMON

    const numero = String(pokemon.id).padStart(3, "0");


    // NOME EM LETRAS MAIÚSCULAS

    const nome = pokemon.name.toUpperCase();


    // IMAGEM OFICIAL

    const imagem =
        pokemon.sprites.other["official-artwork"].front_default ||
        pokemon.sprites.front_default;


    // ALTURA E PESO

    const altura = pokemon.height / 10;

    const peso = pokemon.weight / 10;


    // HP DO POKÉMON

    const hp = pokemon.stats.find(
        atributo => atributo.stat.name === "hp"
    ).base_stat;


    // TIPOS DO POKÉMON

    const tipos = pokemon.types.map(tipo => {

        return `
            <span class="badge">
                ${tipo.type.name.toUpperCase()}
            </span>
        `;

    }).join("");
    

    // RETORNAR A CARTA

    return `

        <article class="carta">

            <div class="numero">
                #${numero}
            </div>

            <h3>${nome}</h3>

            <img
                class="imagem-pokemon"
                src="${imagem}"
                alt="${nome}"
                loading="lazy"
            >

            <div class="badges">
                ${tipos}
            </div>

            <div class="informacoes">

                <div class="info">
                    <strong>ALTURA</strong>
                    ${altura.toFixed(1).replace(".", ",")} m
                </div>

                <div class="info">
                    <strong>PESO</strong>
                    ${peso.toFixed(1).replace(".", ",")} kg
                </div>

                <div class="info">
                    <strong>HP</strong>
                    ${hp}
                </div>

                <div class="info">
                    <strong>TIPO</strong>
                    ÁGUA
                </div>

            </div>

        </article>

    `;

}


// FUNÇÃO PRINCIPAL PARA CARREGAR A COLEÇÃO

async function carregarPokemon() {

    try {

        // MENSAGEM DE CARREGAMENTO

        mensagem.textContent = "Carregando Pokémon...";

        mensagem.classList.remove("erro");

        container.innerHTML = "";


        // BUSCAR TODOS OS POKÉMON EM PARALELO

        const resultados = await Promise.all(

            pokemonAgua.map(nome => buscarPokemon(nome))

        );


        // EXIBIR AS CARTAS NO HTML

        container.innerHTML = resultados
            .map(pokemon => criarCarta(pokemon))
            .join("");


        // MENSAGEM DE SUCESSO

        mensagem.textContent =
            `${resultados.length} Pokémon encontrados na coleção!`;


    } catch (erro) {

        // MENSAGEM DE ERRO

        console.error("Erro:", erro);

        mensagem.textContent =
            "Não foi possível carregar os Pokémon. Verifique sua conexão e tente novamente.";

        mensagem.classList.add("erro");

    }

}


// EXECUTAR A FUNÇÃO

carregarPokemon();
