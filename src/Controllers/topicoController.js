// Importar as funções do Model
const topicosModel = require('../models/topicoModel.js');

// ============================================================
// FUNÇÃO: listarTodos (ASSÍNCRONA)
// ROTA: GET /topico
// DESCRIÇÃO: Lista todos os topico do banco de dados
// ============================================================
async function listarTodos(req, res) {
  try {
    const topicos = await topicosModel.listarTodos();
    res.status(200).json(topicos);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar topico', 
      erro: erro.message 
    });
  }
}

async function listarPorView (req,res){
    try{
        const topico = await topicosModel.listarPorView();
        res.status(200).json(topico);
    }catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar por view',
            erro: erro.message
        });
    }
}

// ============================================================
// FUNÇÃO: buscarPoridt (ASSÍNCRONA)
// ROTA: GET /topico/:idt
// ============================================================
async function buscarPoridt(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    
    if (isNaN(idt)) {
      return res.status(400).json({ 
        mensagem: 'idt inválidto' 
      });
    }
    
    const topico = await topicosModel.buscarPoridt(idt);
    
    if (topico) {
      res.status(200).json(topico);
    } else {
      res.status(404).json({ 
        mensagem: `topico ${idt} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar topico',
      erro: erro.message 
    });
  }
}

async function buscarPortopicos (req,res){
    try{
        const topico = parseInt(req.params.topico);

        if (isNaN(topico)) {
            return res.status(400).json({
                mensagem: 'ID inválido'
            });
        }

        const topicos = await topicosModel.buscarPortopicos(topico);
        if (topicos) {
            res.status(200).json(topicos);

            
        } else {
            res.status(404).json({
                mensagem: `Tópico ${topico} não encontrado`
            });
        }
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar',
            erro: erro.message
        });
    }
}

// ============================================================
// FUNÇÃO: criar (ASSÍNCRONA)
// ROTA: POST /topico
// ============================================================
async function criar(req, res) {
  try {
    const { disciplina,professor, descricao_topico } = req.body;
    
    // Validtações
    if (!disciplina || !professor || !descricao_topico) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const novotopico = await topicosModel.criar({ 
      disciplina, 
      professor,
      descricao_topico
    });
    
    res.status(201).json(novotopico);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar topico',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: atualizar (ASSÍNCRONA)
// ROTA: PUT /topico/:idt
// ============================================================
async function atualizar(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    const {disciplina, professor, descricao_topico} = req.body;
    
    if (isNaN(idt)) {
      return res.status(400).json({ 
        mensagem: 'idt inválidto' 
      });
    }
    
    if (!disciplina || !professor || !descricao_topico) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const topicoAtualizado = await topicosModel.atualizar(idt, { 
      disciplina, 
      professor,
      descricao_topico
    });
    
    if (topicoAtualizado) {
      res.status(200).json(topicoAtualizado);
    } else {
      res.status(404).json({ 
        mensagem: `topico ${idt} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar topicos',
      erro: erro.message 
    });
  }
}

// ============================================================
// FUNÇÃO: deletar (ASSÍNCRONA)
// ROTA: DELETE /topico/:idt
// ============================================================
async function deletar(req, res) {
  try {
    const idt = parseInt(req.params.idt);
    
    if (isNaN(idt)) {
      return res.status(400).json({ 
        mensagem: 'idt inválido' 
      });
    }
    
    const deletado = await topicosModel.deletar(idt);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `topicos ${idt} removido com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `topicos ${idt} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar topicos',
      erro: erro.message 
    });
  }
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

