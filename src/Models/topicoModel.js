// Importar o pool de conexões do PostgreSQL
const pool = require('../config/database');

// ============================================================
// FUNÇÃO: listarTodos
// DESCRIÇÃO: Retorna todos os topicos do banco
// RETORNO: Promise com array de topicos
// ============================================================
// pool.query() já retorna uma Promise automaticamente!
// Não precisamos criar new Promise como fizemos no SQLite
async function listarTodos() {
  // PostgreSQL: a query retorna um objeto 'result'
  const result = await pool.query(
    'SELECT * FROM topicos ORDER BY idt'
  );
  
  // Os dados ficam em result.rows
  return result.rows;
}

async function listarPorView() {
    const result = await pool.query(
        'SELECT * FROM matematica'
    );
    return result.rows;
}
// ============================================================
// FUNÇÃO: buscarPoridt
// DESCRIÇÃO: Busca um produto específico
// PARÂMETRO: idt (número)
// RETORNO: Promise com o produto ou undefined
// ============================================================
async function buscarPoridt(idt) {
  // PostgreSQL usa $1, $2, $3... como placeholders
  // (SQLite usava ? ? ?)
  const result = await pool.query(
    'SELECT * FROM topicos WHERE idt = $1',
    [idt]  // O array com os valores dos placeholders
  );
  
  // Retorna o primeiro resultado (ou undefined se não achar)
  return result.rows[0];
}

async function buscarPortopicos(idt) {
    const result = await pool.query(
        'SELECT enunciado FROM questoes WHERE topicoid = $1',
        [idt]
    );
    return result.rows;
}

// ============================================================
// FUNÇÃO: criar
// DESCRIÇÃO: Insere um novo produto no banco
// PARÂMETRO: dados (objeto)
// RETORNO: Promise com o produto criado (incluindo o idt)
// ============================================================
async function criar(dados) {
  const { disciplina, professor, descricao_topico } = dados;
  
  // RETURNING * é um retopicos do PostgreSQL que retorna
  // o registro inseridto automaticamente!
  const sql = `
    INSERT INTO topicos (disciplina, professor, descricao_topico)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  
  // Executar a query com os valores
  const result = await pool.query(
    sql,
    [ disciplina, professor, descricao_topico ]
  );
  
  // O produto inseridto com o idt gerado pelo banco
  return result.rows[0];
}

// ============================================================
// FUNÇÃO: atualizar
// DESCRIÇÃO: Atualiza todos os dados de um produto
// PARÂMETROS: idt, dados
// RETORNO: Promise com produto atualizado ou null
// ============================================================
async function atualizar(idt, dados) {
  const { disciplina, professor, descricao_topico } = dados;
  
  // UPDATE com RETURNING * também retorna o registro atualizado
  const sql = `
    UPDATE topicos
    SET disciplina = $1, professor = $2, descricao_topico = $3
    WHERE idt = $4
    RETURNING *
  `;
  
  const result = await pool.query(
    sql,
    [ disciplina, professor, descricao_topico, idt ]
  );
  
  // Se não atualizou nenhuma linha, retorna null
  return result.rows[0] || null;
}

// ============================================================
// FUNÇÃO: deletar
// DESCRIÇÃO: Remove um produto do banco
// PARÂMETRO: idt (número)
// RETORNO: Promise com true/false
// ============================================================
async function deletar(idt) {
  const result = await pool.query(
    'DELETE FROM topicos WHERE idt = $1',
    [idt]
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
  listarPorView,
  buscarPoridt,
  buscarPortopicos,
  criar,
  atualizar,
  deletar,
};
