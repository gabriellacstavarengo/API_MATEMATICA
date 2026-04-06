// Importar as funções do Model
const questoesModel = require('../Models/questoesModel.js');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /questoes
// DESCRIÇÃO: Lista todos os questoes do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const questoes = await questoesModel.listarTodos();
    res.status(200).json(questoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar questoes', 
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: buscarPoridc (ASSÍNCRONA)
// ROTA: GET /questoes/:idc
// ============================================================
async function buscarPoridc(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    
    if (isNaN(idc)) {
      return res.status(400).json({ 
        mensagem: 'idc inválidco' 
      });
    }
    
    const questoes = await questoesModel.buscarPoridc(idc);
    
    if (questoes) {
      res.status(200).json(questoes);
    } else {
      res.status(404).json({ 
        mensagem: `questoes ${idc} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar questoes',
      erro: erro.message 
    });
  }
}

async function buscarComLike (req,res) {
    try {
        const{enunciado} = req.params;
        const questoes = await questoesModel.buscarComLike (enunciado);
        res.status (200).json(questoes);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar questoes com like',
            erro: erro.message
        });
    }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /questoes
// ============================================================
async function criar(req, res) {
  try {
    const { topicoid,enunciado, resposta, link_bib, dtinclusao } = req.body;
    
    // Validcações
    if (!topicoid || !enunciado || !resposta || !link_bib || !dtinclusao) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const novoquestoes = await questoesModel.criar({ 
      topicoid, 
      enunciado,
      resposta,
      link_bib,
      dtinclusao
    });
    
    res.status(201).json(novoquestoes);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar questoes',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /questoes/:idc
// ============================================================
async function atualizar(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    const {topicoid, enunciado, resposta, link_bib, dtinclusao} = req.body;
    
    if (isNaN(idc)) {
      return res.status(400).json({ 
        mensagem: 'idc inválidco' 
      });
    }
    
    if (!topicoid || !enunciado || !resposta || !link_bib || !dtinclusao) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const questoesAtualizado = await questoesModel.atualizar(idc, { 
      topicoid, 
      enunciado,
      resposta,
      link_bib,
      dtinclusao
    });
    
    if (questoesAtualizado) {
      res.status(200).json(questoesAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `questoes ${idc} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar questoes',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /questoes/:idc
// ============================================================
async function deletar(req, res) {
  try {
    const idc = parseInt(req.params.idc);
    
    if (isNaN(idc)) {
      return res.status(400).json({ 
        mensagem: 'idc inválidco' 
      });
    }
    
    const deletado = await questoesModel.deletar(idc);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `questoess ${idc} removidco com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `questoess ${idc} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar questoess',
      erro: erro.message 
    });
  }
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

