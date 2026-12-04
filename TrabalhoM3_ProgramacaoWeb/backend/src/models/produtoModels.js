export async function getTodosProdutos(db) {
    const colecao = db.collection('produtos');

    return colecao.find().toArray();
}