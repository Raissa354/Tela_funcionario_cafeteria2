
const express = require('express');
const router = express.Router();
const conexao = require('../database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/', async (req, res) => {

    console.log('========== LOGIN ACIONADO ==========');

    try {
        console.log('Dados recebidos:', req.body);

        const { email, senha } = req.body;

        const [funcionarios] = await conexao.promise().query(
            'SELECT * FROM funcionarios WHERE email = ?',
            [email]
        );

        console.log('Funcionários encontrados:', funcionarios.length);

        if (funcionarios.length === 0) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const funcionario = funcionarios[0];

        const senhaCorreta = await bcrypt.compare(
            senha,
            funcionario.senha
        );

        console.log('Senha validada:', senhaCorreta);

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: 'E-mail ou senha incorretos.'
            });
        }

        const token = jwt.sign(
            { id: funcionario.id },
            process.env.JWT_SECRET,
            { expiresIn: '8h' }
        );

        console.log('Token gerado com sucesso!');

        res.json({
            mensagem: 'Login realizado com sucesso!',
            token
        });

    } catch (erro) {
        console.error('ERRO COMPLETO:', erro);

        res.status(500).json({
            mensagem: 'Erro ao realizar login.'
        });
    }
});

module.exports = router;

