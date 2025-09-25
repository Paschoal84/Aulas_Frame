const express = require('express')
const app = express()
const port = 3000

const healthCheckRoutes = require('./routes/healthCheck')
const usersRoutes = require('./routes/usersRoutes')
const alunoRoutes = require('./routes/alunoRoutes')

app.use(express.json())

app.use('/users', usersRoutes)
app.use('/', healthCheckRoutes)
app.use('/alunos', alunoRoutes )

app.listen(port, () => {
    console.log(`Servidor rodadndo na porta: ${port}`)
})