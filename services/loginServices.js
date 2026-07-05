import api from "./api";

export const logarServico = async (cpf, senha) => {
    try {
        const resposta = await api.post('/login', { cpf, senha });
        
        // 1. Salva o Token no navegador
        localStorage.setItem('@Clinica:token', resposta.data.data.token);
        
        // 2. Salva os dados do usuário (opcional, para exibir o nome na tela)
        localStorage.setItem('@Clinica:user', JSON.stringify(resposta.data.data));
        
        return resposta.data;

    } catch (erro) {
        throw erro;
    }
}