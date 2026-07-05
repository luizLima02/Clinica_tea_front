import api from "./api";

export const cadastrarProfissional = async (dadosProfissional) => {
    try{
        dadosProfissional["area"] = dadosProfissional["area"].toLowerCase();
        if(dadosProfissional["area"].toLowerCase() === "secretaria" ||
           dadosProfissional["area"].toLowerCase() === "administração"){
            const resposta = await api.post('/funcionarios', dadosProfissional);
            return resposta.data;
        }else{
            const resposta = await api.post('/profissionais', dadosProfissional);
            return resposta.data;
        }
    }catch (error) {
        throw error;
    }
};


export const getProfissionais = async () => {
    try{
        const consultas = await api.get(`/profissionais/`);
        return consultas.data;
    }catch (error) {
        throw error;
    }
};

export const getConsultasProfissionalDia = async (profId, dia) => {
    try{
        const consultas = await api.get(`consultas/profissional/${profId}/${dia}`);
        return consultas.data;
    }catch (error) {
        throw error;
    }
};

export const getProfissionalById = async (id) => {
    try{
        const consultas = await api.get(`/profissionais/${id}`);
        return consultas.data;
    }catch (error) {
        throw error;
    }
};

export const getProfissionaisByName = async (name) => {
    try{
        const consultas = await api.get(`/profissionais/`);

        const profissionais = Object.fromEntries(
            Object.entries(consultas.data.data).filter(([key, value]) => value.toLowerCase() === name.toLowerCase())
        );
        return profissionais;
    }catch (error) {
        throw error;
    }
};

export const getProfissionaisByArea = async (area) => {
    try{
        const profissionais = await api.get(`/profissionais/area/${area.toLowerCase()}`);
        return profissionais.data;
    }catch (error) {
        throw error;
    }
};