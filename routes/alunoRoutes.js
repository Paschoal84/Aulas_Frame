const express = require('express')
const router = express.Router()
const alunoController = require('../controllers/alunoController')

router.post('/', alunoController.criarAluno)

router.get('/', alunoController.listarAlunos)

router.get('/:id', alunoController.listarAlunoId)

router.put('/:id', alunoController.atualizarAlunoId)

router.delete('/:id', alunoController.excluirAlunoID)

module.exports = router