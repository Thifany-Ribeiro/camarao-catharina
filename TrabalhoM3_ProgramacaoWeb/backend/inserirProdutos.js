import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import conectarAoBanco from './src/config/dbConfig.js';

// Carregar as configurações do .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

// Os produtos (nome, descrição, preço, imagem...) ficam em backend/produtos.json.
// Para atualizar preços e descrições, edite aquele arquivo e rode: npm run produtos
const produtos = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'produtos.json'), 'utf8')
);

// Substitui os produtos do banco pelos do arquivo produtos.json
async function inserirProdutos() {
    let mongoClient;

    try {
        mongoClient = await conectarAoBanco(
            process.env.STRING_CONEXAO
        );

        const db = mongoClient.db('camarao_catarina');

        const colecao = db.collection('produtos');

        // Apaga os produtos antigos para não duplicar ao rodar de novo
        await colecao.deleteMany({});

        const resultado = await colecao.insertMany(produtos);

        console.log(`${resultado.insertedCount} produtos cadastrados com sucesso!`);

    } catch (erro) {
        console.error('Erro ao cadastrar produtos:', erro);

    } finally {
        if (mongoClient) {
            await mongoClient.close();
        }
    }
}

inserirProdutos();
