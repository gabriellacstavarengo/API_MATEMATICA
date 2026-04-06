// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const topicoController = require('../Controllers/topicoController.js');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /topico - Listar todos os topico
router.get('/', topicoController.listarTodos);

router.get('/view', topicoController.listarPorView);

// GET /topico/:idt - Buscar curso específico por idt
router.get('/:idt', topicoController.buscarPoridt);

router.get('/topico/:topico', topicoController.buscarPortopicos);

// POST /topico - Criar novo curso
router.post('/', topicoController.criar);

// PUT /topico/:idt - Atualizar curso
router.put('/:idt', topicoController.atualizar);

// DELETE /topico/:idt - Deletar curso
router.delete('/:idt', topicoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;

