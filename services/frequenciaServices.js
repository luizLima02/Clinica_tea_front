import api from "./api";

export const iniciarFrequencia = async (consultaId, data, presenca) => {
    try{
        const frequencia = await api.post(`/frequencias`, {
            consultaId: consultaId, 
            data: data, 
            presenca: presenca
        });
        return frequencia.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};


export const getFrequenciasConsultaDia = async (id, dia) => {
    try{
        const resposta = await api.get(`/frequencias/${id}/${dia}`);
        return resposta.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

export const getFrequenciasConsulta = async (id) => {
    try{
        const resposta = await api.get(`/frequencias/${id}`);
        return resposta.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

export const alterarFrequenciaConsultaData = async (id, data, presenca) => {
    try{
        const resposta = await api.put(`/frequencias`, {
            consultaId: id, 
            dia: data, 
            presenca: presenca
        });
        return resposta.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

