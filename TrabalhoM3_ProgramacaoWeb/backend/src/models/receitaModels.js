export async function getTodasReceitas(db) {
    const colecao = db.collection('receitas');

    return colecao.find().toArray();
}