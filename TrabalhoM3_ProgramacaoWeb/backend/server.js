
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import conectarAoBanco from './src/config/dbConfig.js';
import { getTodosProdutos } from './src/models/produtoModels.js';
import { getTodasReceitas } from './src/models/receitaModels.js';

// Configurações de caminho
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carregar variáveis do arquivo .env
dotenv.config({ path: path.join(__dirname, '.env') });

// Criar aplicação
const app = express();

app.use(cors());
app.use(express.json());

// Disponibilizar somente os arquivos públicos do site (páginas, CSS, JS e imagens).
// A pasta backend/ (com o .env) e a node_modules NÃO ficam acessíveis pelo navegador.
const raizSite = path.resolve(__dirname, '..');

app.use('/css', express.static(path.join(raizSite, 'css')));
app.use('/javaScript', express.static(path.join(raizSite, 'javaScript')));
app.use('/imagens', express.static(path.join(raizSite, 'imagens')));

['inicio', 'produtos', 'receitas'].forEach((pagina) => {
    app.get(`/${pagina}.html`, (req, res) => {
        res.sendFile(path.join(raizSite, `${pagina}.html`));
    });
});

// Página inicial do site
app.get('/', (req, res) => {
    res.redirect('/inicio.html');
});

const PORT = process.env.PORT || 3000;

// Iniciar servidor e conectar ao banco
async function iniciarServidor() {
    try {
        const mongoClient = await conectarAoBanco(
            process.env.STRING_CONEXAO
        );

        const db = mongoClient.db('camarao_catarina');
        

        app.get('/api/teste', (req, res) => {
            res.json({
                mensagem: 'Servidor e MongoDB funcionando!',
                banco: db.databaseName
            });
        });

                // Rota para buscar todos os produtos
        app.get('/api/produtos', async (req, res) => {
            try {
                const produtos = await getTodosProdutos(db);
                res.json(produtos);
            } catch (erro) {
                res.status(500).json({
                    mensagem: 'Erro ao buscar produtos',
                    erro: erro.message
                });
            }
        });
        app.get('/api/receitas', async (req, res) => {
            try {
                const receitas = await getTodasReceitas(db);
                res.json(receitas);

            } catch (erro) {
                res.status(500).json({
                    mensagem: 'Erro ao buscar receitas',
                    erro: erro.message
                });
            }
        });

        // Rotas de API inexistentes respondem em JSON
        app.use('/api', (req, res) => {
            res.status(404).json({ mensagem: 'Rota não encontrada' });
        });

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (erro) {
        console.error('Erro ao iniciar o servidor:', erro);
    }
}

iniciarServidor();
