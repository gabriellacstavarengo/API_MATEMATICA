// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const questoesController = require('../Controllers/questoesController.js');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /questoes - Listar todos os questoes
router.get('/', questoesController.listarTodos);

// GET /questoes/:idc - Buscar curso específico por idc
router.get('/:idc', questoesController.buscarPoridc);

router.get('/enunciado/:enunciado', questoesController.buscarComLike);

// POST /questoes - Criar novo curso
router.post('/', questoesController.criar);

// PUT /questoes/:idc - Atualizar curso
router.put('/:idc', questoesController.atualizar);

// DELETE /questoes/:idc - Deletar curso
router.delete('/:idc', questoesController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;