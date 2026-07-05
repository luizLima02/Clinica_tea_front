import api from "./api";

export const alocarVaga = async (dados_vaga) => {
    try{
       const resposta = await api.post("/consultas/", dados_vaga);
       return resposta.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

export const consultaDia = async (diaSemana) => {
    try{
        const consultas = await api.get(`/consultas/${diaSemana}`);
        return consultas.data;
    }catch (error) {
        throw error;
    }
};


export const consultaProfissionalDia = async (profissionalID, diaSemana) => {
    try{
        const consultas = await api.get(`/consultas/profissional/${profissionalID}/${diaSemana}`);
        return consultas.data;
    }catch (error) {
        throw error;
    }
};