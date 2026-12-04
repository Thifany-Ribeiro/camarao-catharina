import conectarAoBanco from './src/config/dbConfig.js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Caminhos relativos a este arquivo (funciona de qualquer pasta)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

async function atualizarReceitas() {
    const mongoClient = await conectarAoBanco(process.env.STRING_CONEXAO);

    try {
        const db = mongoClient.db('camarao_catarina');

        const receitas = JSON.parse(
            fs.readFileSync(path.join(__dirname, 'receitas.json'), 'utf8')
        );

        // Confere se o arquivo contém as 42 receitas
        if (receitas.length !== 42) {
            console.log(`Foram encontradas apenas ${receitas.length} receitas. Nada foi apagado.`);
            return;
        }

        // Apaga as receitas antigas
        await db.collection('receitas').deleteMany({});

        // Insere as 42 receitas corretas
        await db.collection('receitas').insertMany(receitas);

        const total = await db.collection('receitas').countDocuments();

        console.log(`${total} receitas cadastradas no MongoDB!`);

    } finally {
        await mongoClient.close();
    }
}

atualizarReceitas();
