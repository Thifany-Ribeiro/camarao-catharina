
# Camarão Catharina

## 1. Sobre o projeto

O Camarão Catharina é um sistema web desenvolvido como parte de um projeto de extensão do curso de Ciência da Computação da UNIVALI.

O sistema tem como objetivo divulgar os produtos empanados comercializados pelo microempreendedor, apresentando informações sobre os produtos e disponibilizando receitas relacionadas.

A aplicação foi desenvolvida para auxiliar na divulgação do negócio e ampliar sua presença digital.

## 2. Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- Express
- MongoDB
- Dotenv
- CORS

## 3. Estrutura do projeto

```text
TrabalhoM3_ProgramacaoWeb/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── dbConfig.js
│   │   └── models/
│   │       ├── produtoModels.js
│   │       └── receitaModels.js
│   │
│   ├── .env
│   ├── inserirProdutos.js
│   ├── inserirReceitas.js
│   ├── produtos.json
│   ├── receitas.json
│   ├── verificarPendencias.js
│   └── server.js
│
├── css/
│   ├── inicio.css
│   ├── produtos.css
│   └── receitas.css
│
├── imagens/
│   ├── produtos/
│   └── receitas/
│
├── javaScript/
│   ├── inicio.js
│   ├── produtos.js
│   └── receitas.js
│
├── inicio.html
├── produtos.html
├── receitas.html
├── package.json
├── package-lock.json
└── README.md
```

## 4. Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- Node.js (versão 20.19.0 ou superior).
- NPM.
- Acesso a um banco de dados MongoDB.

## 5. Instalação

Baixe ou clone o projeto e abra o terminal na pasta principal.

Execute o comando para instalar as dependências:

```bash
npm install
```

## 6. Configuração do banco de dados

O sistema utiliza o MongoDB para armazenar os produtos e as receitas.

Para configurar a conexão, crie um arquivo `.env` dentro da pasta `backend`.

Adicione a seguinte variável:

```env
STRING_CONEXAO=sua_string_de_conexao_do_mongodb
```

Substitua o valor de exemplo pela string de conexão do banco de dados.

O banco utilizado pelo sistema é:

`camarao_catarina`

**Importante:** o arquivo `.env` contém informações privadas de conexão e não deve ser compartilhado publicamente.

## 7. Execução do sistema

Após instalar as dependências e configurar o banco de dados, abra o terminal na pasta principal do projeto e execute:

```bash
npm start
```

O servidor será iniciado na porta 3000, caso não exista outra porta configurada.

A mensagem esperada no terminal é:

```text
Servidor rodando em http://localhost:3000
```

## 8. Acesso ao sistema

Com o servidor em execução, acesse pelo navegador:

- Página inicial: http://localhost:3000
- Produtos: http://localhost:3000/produtos.html
- Receitas: http://localhost:3000/receitas.html

## 9. APIs disponíveis

O sistema disponibiliza as seguintes rotas:

| Rota | Descrição |
|---|---|
| GET /api/teste | Verifica a conexão com o servidor e o banco de dados |
| GET /api/produtos | Retorna os produtos cadastrados |
| GET /api/receitas | Retorna as receitas cadastradas |

## 10. Scripts disponíveis

Os scripts podem ser executados pelo terminal, na pasta principal do projeto.

**Inserção de produtos:**

```bash
npm run produtos
```

**Inserção de receitas:**

```bash
npm run receitas
```

**Verificação de pendências:**

```bash
npm run verificar
```

**Inicialização do servidor:**

```bash
npm start
```

Os scripts de inserção devem ser utilizados conforme a necessidade de cadastrar ou atualizar os dados no banco.

## 11. Banco de dados

O MongoDB é utilizado para armazenar as informações dos produtos e das receitas.

O projeto disponibiliza arquivos JSON e scripts JavaScript para auxiliar na inserção dos dados:

- produtos.json
- receitas.json
- inserirProdutos.js
- inserirReceitas.js

## 12. Considerações finais

O projeto Camarão Catharina foi desenvolvido com o propósito de oferecer uma solução digital para a divulgação dos produtos empanados do microempreendedor.

Por meio do desenvolvimento web e da integração com banco de dados, foram aplicados conhecimentos adquiridos durante o curso de Ciência da Computação.

## 13. Link
O sistema está disponível na internet por meio da plataforma Render.

Link do site: https://camarao-catharina.onrender.com/inicio.html

O acesso permite visualizar as páginas inicial, de produtos e de receitas sem precisar executar o projeto localmente.