const express = require ('express')
const router = express.Router()

//Rota para obter todos os usuarios
router.get('/', (req, res) => {
    console.log('GET /users')
    res.send('Lista de usuários')
})

module.exports = router