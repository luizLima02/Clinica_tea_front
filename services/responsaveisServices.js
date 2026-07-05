import api from "./api";

export const getResponsavelByCpf = async (cpf) => {
    try{
        const responsavel = await api.get(`/responsaveis/cpf/${cpf}`);
        return responsavel.data.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

export const getCriancasFromResponsavel = async (id) => {
    try{
        const criancas = await api.get(`/responsaveis/${id}/criancas`);
        return criancas.data.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

