// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os questoes do banco
// RETORNO: Promise com array de questoes
// ============================================================
// pool.query() já retorna uma Promise automaticamente!
// Não precisamos criar new Promise como fizemos no SQLite
async function listarTodos() {
  // PostgreSQL: a query retorna um objeto 'result'
  const result = await pool.query(
    'SELECT * FROM questoes ORDER BY idc'
  );
  
  // Os dados ficam em result.rows
  return result.rows;
}

// ============================================================
// FUNÇÃO: buscarPoridc
// DESCRIÇÃO: Busca um produto específico
// PARÂMETRO: idc (número)
// RETORNO: Promise com o produto ou undefined
// ============================================================
async function buscarPoridc(idc) {
  // PostgreSQL usa $1, $2, $3... como placeholders
  // (SQLite usava ? ? ?)
  const result = await pool.query(
    'SELECT * FROM questoes WHERE idc = $1',
    [idc]  // O array com os valores dos placeholders
  );
  
  // Retorna o primeiro resultado (ou undefined se não achar)
  return result.rows[0];
}

async function buscarComLike(nome) {
    const sql = 'SELECT enunciado, resposta FROM questoes WHERE enunciado ILIKE $1';
    const result = await pool.query(
        sql,
        [`%${nome}%`]
    );
    return result.rows;
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo produto no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com o produto criado (incluindo o idc)
// ============================================================
async function criar(dados) {
  const { topicoid, enunciado, resposta, link_bib, dtinclusao } = dados;
  
  // RETURNING * é um requestoes do PostgreSQL que retorna
  // o registro inseridco automaticamente!
  const sql = `
    INSERT INTO questoes (topicoid, enunciado, resposta, link_bib, dtinclusao)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
  
  // Executar a query com os valores
  const result = await pool.query(
    sql,
    [ topicoid, enunciado, resposta, link_bib, dtinclusao ]
  );
  
  // O produto inseridco com o idc gerado pelo banco
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um produto
// PARÂMETROS: idc, dados
// RETORNO: Promise com produto atualizado ou null
// ============================================================
async function atualizar(idc, dados) {
  const { topicoid, enunciado, resposta, link_bib, dtinclusao } = dados;
  
  // UPDATE com RETURNING * também retorna o registro atualizado
  const sql = `
    UPDATE questoes
    SET topicoid = $1, enunciado = $2, resposta = $3, link_bib = $4, dtinclusao = $5
    WHERE idc = $6
    RETURNING *
  `;
  
  const result = await pool.query(
    sql,
    [ topicoid, enunciado, resposta,link_bib,dtinclusao, idc ]
  );
  
  // Se não atualizou nenhuma linha, retorna null
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um produto do banco
// PARÂMETRO: idc (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(idc) {
  const result = await pool.query(
    'DELETE FROM questoes WHERE idc = $1',
    [idc]
  );
  
  // rowCount indica quantas linhas foram afetadas
  // Se for > 0, significa que deletou algo
  return result.rowCount > 0;
}

// ============================================================
// EXPORTAR TODAS AS FUNÇÕES
// ============================================================
module.exports = {
  listarTodos,
  buscarPoridc,
  buscarComLike,
  criar,
  atualizar,
  deletar,
};
