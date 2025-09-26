const aluno = require('../models/alunoModel');
const AlunoModel = require('../models/alunoModel');
const EnderecoModel = require('../models/enderecoModel');
const {validarCPF, validarRG, validarDataNascimento} = require('../utils/utils');
const {Op} = require('sequelize');

exports.criarAluno = async (data) => {
        const { nome, ra, cpf, rg, data_nascimento, endereco, email, telefone } = data;
        validarCPF(cpf);
        
        if(!validarRG(rg)) {
            throw new Error("RG Inválido");
            
        }
        
        if(!validarDataNascimento(data_nascimento)) {
            throw new Error("Idade minima é 16 anos");
        }
        const [aluno, criado] = await AlunoModel.findOrCreate(
        {
            where: {
                [Op.or]: [{ ra }, { cpf }, { rg }]
            }, defaults: {
                nome,
                ra,
                cpf,
                rg,
                data_nascimento,
                enderecos: endereco ? [endereco] : [],
                email,
                telefone,

            }, include: [{ model: EnderecoModel, as: "enderecos" }]
        },
    );

    if (!criado) {
        throw new Error('Aluno com RA, CPF ou RG já cadastrado');
    }
    
    return aluno;

}

exports.listarAlunos = async () => {
    const aluno = await AlunoModel.findAll({include: [{ model: EnderecoModel, as: "enderecos"}]})

    return aluno
}

exports.listarAlunoId = async (id) => {
    const aluno = await AlunoModel.findByPk(id, {include: [{ model: EnderecoModel, as: "enderecos"}]})

    return aluno
}

exports.atualizarAlunoId = async (id, data) => {
    const { nome, ra, cpf, rg, data_nascimento, endereco, email, telefone } = data;
        validarCPF(cpf);
        
        if(!validarRG(rg)) {
            throw new Error("RG Inválido");
            
        }
        
        if(!validarDataNascimento(data_nascimento)) {
            throw new Error("Idade minima é 16 anos");
        }
        const aluno = await AlunoModel.update(
        {
            nome,
            ra,
            cpf,
            rg,
            data_nascimento,
            enderecos: endereco ? [endereco] : [],
            email,
            telefone,
        },
        {
            where: { id_aluno: id }
        }
    );

    return aluno
}

exports.excluirAlunoId = async (id) => {
    const aluno = await AlunoModel.destroy({ where: { id_aluno: id } })

    return aluno
}