import api from "./api";


export const getCriancas = async () => {
    try{
        const criancas = await api.get(`/criancas`);
        return criancas.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

export const getCriancasAndResponsaveis = async (id) => {
    try{
        const criancas = await api.get(`/criancas/${id}/responsaveis`);
        return criancas.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};


export const atualizarNivelCrianca = async (id, nivel) => {
    try{
        const crianca = await api.put(`/criancas/${id}`, {suporte: parseInt(nivel)});
        return crianca.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

