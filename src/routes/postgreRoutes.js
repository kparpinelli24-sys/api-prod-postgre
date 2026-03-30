// Importar o Express para criar o router
const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const postgreController = require('../controllers/postgreController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /produtos - Listar todos os produtos
router.get('/', postgreController.listarTodos);

// GET /produtos/categoria/:categoria - Buscar por categoria
router.get('/categoria/:categoria', postgreController.buscarPorCategoria);

// GET /produtos/:id - Buscar produto específico por ID
router.get('/:id', postgreController.buscarPorId);

// POST /produtos - Criar novo produto
router.post('/', postgreController.criar);

// PUT /produtos/:id - Atualizar produto completo
router.put('/:id', postgreController.atualizar);

// DELETE /produtos/:id - Deletar produto
router.delete('/:id', postgreController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
