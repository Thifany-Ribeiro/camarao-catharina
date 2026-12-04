// Mostra o que ainda falta preencher à mão. Não usa o banco de dados.
// Uso: npm run verificar
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(__dirname, '..');

const lerJson = (arquivo) =>
    JSON.parse(fs.readFileSync(path.join(__dirname, arquivo), 'utf8'));

const produtos = lerJson('produtos.json');
const receitas = lerJson('receitas.json');

const existe = (caminho) => fs.existsSync(path.join(raiz, caminho));
const semDescricao = (p) => !p.descricao || /a informar/i.test(p.descricao);

const semPreco = produtos.filter((p) => p.preco == null || p.preco === '');
const semDesc = produtos.filter(semDescricao);
const produtosSemFoto = produtos.filter((p) => !p.imagem || !existe(p.imagem));
const receitasSemFoto = [...new Set(receitas.map((r) => r.imagem))].filter(
    (img) => !existe(img)
);

const html = fs.readFileSync(path.join(raiz, 'inicio.html'), 'utf8');
const textoVazio = (classe) =>
    new RegExp(`<p class="${classe}">\\s*</p>`).test(html);

const linhas = (titulo, itens) => {
    console.log(`\n${titulo} (${itens.length})`);
    itens.forEach((item) => console.log(`  - ${item}`));
};

console.log('=== PENDÊNCIAS DO SITE CAMARÃO CATARINA ===');

linhas('Produtos sem preço (backend/produtos.json → "preco")',
    semPreco.map((p) => p.nome));
linhas('Produtos sem descrição (backend/produtos.json → "descricao")',
    semDesc.map((p) => p.nome));
linhas('Fotos de produtos que faltam (pasta imagens/produtos/)',
    produtosSemFoto.map((p) => p.imagem));
linhas('Fotos de receitas que faltam (pasta imagens/)', receitasSemFoto);

const pendenciasHome = [];
if (textoVazio('descricao')) pendenciasHome.push('inicio.html → texto <p class="descricao">');
if (textoVazio('observacao')) pendenciasHome.push('inicio.html → texto <p class="observacao">');
if (!existe('imagens/capa.jpg')) pendenciasHome.push('imagens/capa.jpg (foto da página inicial)');
linhas('Página inicial', pendenciasHome);

console.log('\nDepois de editar produtos.json, atualize o banco com: npm run produtos');
