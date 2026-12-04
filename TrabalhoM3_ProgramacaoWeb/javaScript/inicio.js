// Se a foto de apresentação (imagens/capa.jpg) ainda não existir,
// remove a imagem quebrada e deixa o aviso "Foto a adicionar" visível.
const fotoApresentacao = document.querySelector(".imagem-apresentacao img");

if (fotoApresentacao) {
    const removerFoto = () => fotoApresentacao.remove();

    if (fotoApresentacao.complete && fotoApresentacao.naturalWidth === 0) {
        removerFoto();
    } else {
        fotoApresentacao.addEventListener("error", removerFoto);
    }
}
