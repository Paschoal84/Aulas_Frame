const AlunoService = require('../services/alunoService');

exports.criarAluno = async (req, res) => {
    try {
        const aluno = await AlunoService.criarAluno(req.body);

        res.status(201).json({ success: true, message: `Aluno ${aluno.nome} criado com sucesso!`});

    } catch (error) {
        console.error('Erro ao criar aluno:', error);
        res.status(400).json({ success: false, erro: error.message});
    }
};

exports.listarAlunos = async (req, res) => {
    try {
        const aluno = await AlunoService.listarAlunos();

        res.status(200).json(aluno);

    } catch (error) {
        console.error(`Erro ao criar lista de alunos:`, error);
        res.status(400).json({ success: false, erro: error.message});
    }
}

exports.listarAlunoId = async (req, res) => {
    try {
        const aluno = await AlunoService.listarAlunoId(req.params.id);
        if (!aluno) {
            res.status(400).json({ success: false, erro: 'Aluno não localizado' })
        }
        res.status(200).json(aluno);

    } catch (error) {
        res.status(400).json({ success: false, erro: error.message});
    }
}

exports.atualizarAlunoId = async (req, res) => {
    try {
        const aluno = await AlunoService.atualizarAlunoId(req.params.id, req.body);
        if (!aluno) {
            res.status(400).json({ success: false, erro: 'Aluno não localizado'})
        }
        res.status(200).json(aluno);
    } catch (error) {
        res.status(400).json({ success: true, erro: error.message});
    }
}

exports.excluirAlunoId = async (req, res) => {
    try {
        const aluno = await AlunoService.excluirAlunoId(req.params.id);
        if (!aluno) {
            res.status(400).json({ success: false, erro: 'Aluno não localizado'})
        }
        res.status(200).json({ success: true, message: 'Aluno excluído com sucesso' });

    } catch (error) {
        res.status(400).json({ success: false, erro: error.message});
    }
}