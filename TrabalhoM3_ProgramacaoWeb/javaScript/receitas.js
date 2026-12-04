
const listaReceitas = document.querySelector("#lista-receitas");

async function carregarReceitas() {
    try {
        const resposta = await fetch("/api/receitas");
        const receitas = await resposta.json();

        const grupos = {};

        receitas.forEach((receita) => {
            if (!grupos[receita.produto]) {
                grupos[receita.produto] = {
                    categoria: receita.categoria,
                    linkYoutube: receita.linkYoutube,
                    receitas: []
                };
            }

            grupos[receita.produto].receitas.push(receita);
        });

        listaReceitas.innerHTML = "";

        for (const produto in grupos) {
            const grupo = grupos[produto];

            const cards = grupo.receitas.map((receita) => `
                <div class="card-receita">
                    <div class="foto-receita">
                        <img src="${receita.imagem}" alt="${receita.nome}" loading="lazy">
                    </div>

                    <div class="conteudo-receita">
                        <h3>${receita.nome}</h3>

                        <p class="tempo">
                            ${receita.tempo} | ${receita.porcoes}
                        </p>

                        <h4>Ingredientes</h4>
                        <ul>
                            ${receita.ingredientes.map(item => `<li>${item}</li>`).join("")}
                        </ul>

                        <h4>Modo de preparo</h4>
                        <ol>
                            ${receita.preparo.map(item => `<li>${item}</li>`).join("")}
                        </ol>
                    </div>
                </div>
            `).join("");

            listaReceitas.innerHTML += `
                <div class="grupo-produto" data-categoria="${grupo.categoria}">
                    <h2>${produto}</h2>

                    <div class="receitas-produto">
                        ${cards}
                    </div>

                    <div class="mais-receitas">
                        <h3>Quer mais receitas com ${produto}?</h3>
                        <p>Confira outras ideias de preparo em vídeos.</p>

                        <a href="${grupo.linkYoutube}" target="_blank" rel="noopener noreferrer">
                            Ver várias receitas no YouTube →
                        </a>
                    </div>
                </div>
            `;
        }

        configurarFiltros();
        configurarImagensAusentes();

    } catch (erro) {
        console.error("Erro ao carregar receitas:", erro);
        listaReceitas.innerHTML = "<p>Não foi possível carregar as receitas.</p>";
    }
}

// Se o arquivo da foto da receita ainda não existir, mostra um aviso no lugar
function configurarImagensAusentes() {
    document.querySelectorAll(".foto-receita img").forEach((img) => {
        const mostrarAviso = () => {
            img.parentElement.classList.add("sem-foto");
            img.parentElement.innerHTML = "<span>—</span><p>Foto a adicionar</p>";
        };

        // O erro pode ter acontecido antes do listener ser criado
        if (img.complete && img.naturalWidth === 0) {
            mostrarAviso();
        } else {
            img.addEventListener("error", mostrarAviso);
        }
    });
}

function configurarFiltros() {
    const filtros = document.querySelectorAll(".filtro");
    const grupos = document.querySelectorAll(".grupo-produto");

    filtros.forEach((filtro) => {
        filtro.addEventListener("click", () => {
            filtros.forEach((botao) => {
                botao.classList.remove("ativo");
            });

            filtro.classList.add("ativo");

            const categoriaSelecionada = filtro.dataset.categoria;

            grupos.forEach((grupo) => {
                const categoria = grupo.dataset.categoria;

                if (categoriaSelecionada === "todos" ||
                    categoria === categoriaSelecionada) {
                    grupo.classList.remove("escondido");
                } else {
                    grupo.classList.add("escondido");
                }
            });
        });
    });
}

carregarReceitas();
