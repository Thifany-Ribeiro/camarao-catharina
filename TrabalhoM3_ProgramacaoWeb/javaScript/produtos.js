
const listaProdutos = document.querySelector("#lista-produtos");
const filtros = document.querySelectorAll(".filtro");

let produtos = [];

async function carregarProdutos() {
    try {
        const resposta = await fetch("/api/produtos");

        if (!resposta.ok) {
            throw new Error("Erro ao buscar produtos");
        }

        produtos = await resposta.json();

        mostrarProdutos(produtos);

    } catch (erro) {
        console.error("Erro:", erro);
        listaProdutos.innerHTML = "<p>Não foi possível carregar os produtos.</p>";
    }
}

// Evita que textos vindos do banco quebrem o HTML
function escapar(texto) {
    return String(texto ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// Ex.: 30 -> "R$ 30,00" | com unidade "kg" -> "R$ 45,90 / kg"
function formatarPreco(produto) {
    if (produto.preco == null || produto.preco === "") {
        return "Preço a informar";
    }

    const valor = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    return produto.unidade ? `${valor} / ${escapar(produto.unidade)}` : valor;
}

function marcarFotoAusente(foto) {
    foto.innerHTML = `
        <span>—</span>
        <p>Foto a adicionar</p>
    `;
}

function mostrarProdutos(lista) {
    listaProdutos.innerHTML = "";

    if (lista.length === 0) {
        listaProdutos.innerHTML = "<p>Nenhum produto encontrado nesta categoria.</p>";
        return;
    }

    lista.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("card-produto");
        card.dataset.categoria = produto.categoria;

        card.innerHTML = `
            <div class="foto-produto"></div>

            <div class="informacoes">
                <span class="categoria">${escapar(produto.categoria).toUpperCase()}</span>

                <h2>${escapar(produto.nome)}</h2>

                <p class="descricao">
                    ${escapar(produto.descricao) || "Descrição a informar."}
                </p>

                <span class="tipo">${escapar(produto.tipo) || "Empanado"}</span>

                <h3>${formatarPreco(produto)}</h3>
            </div>
        `;

        // Foto: usa a imagem cadastrada; se não existir o arquivo, mostra o aviso
        const foto = card.querySelector(".foto-produto");

        if (produto.imagem) {
            const img = document.createElement("img");
            img.src = produto.imagem;
            img.alt = produto.nome;
            img.loading = "lazy";
            img.addEventListener("error", () => marcarFotoAusente(foto));
            foto.appendChild(img);
        } else {
            marcarFotoAusente(foto);
        }

        listaProdutos.appendChild(card);
    });
}

// Filtros de categoria
filtros.forEach((filtro) => {
    filtro.addEventListener("click", () => {

        filtros.forEach((botao) => {
            botao.classList.remove("ativo");
        });

        filtro.classList.add("ativo");

        const categoria = filtro.dataset.categoria;

        if (categoria === "todos") {
            mostrarProdutos(produtos);
        } else {
            const filtrados = produtos.filter((produto) =>
                produto.categoria === categoria
            );

            mostrarProdutos(filtrados);
        }
    });
});

carregarProdutos();
