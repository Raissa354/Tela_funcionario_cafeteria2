
require('dotenv').config();

const bcrypt = require('bcrypt');
const conexao = require('./database');

async function redefinirSenha() {
    const email = 'funcionario@cafeteria.com';
    const novaSenha = 'cafe!';

    try {
        const hash = await bcrypt.hash(novaSenha, 10);

        const [resultado] = await conexao.promise().query(
            'UPDATE funcionarios SET senha = ? WHERE email = ?',
            [hash, email]
        );

        if (resultado.affectedRows === 0) {
            console.log('Funcionário não encontrado!');
        } else {
            console.log('Senha redefinida com sucesso!');
        }

    } catch (erro) {
        console.log('Erro:', erro.message);

    } finally {
        conexao.end();
    }
}

redefinirSenha();
