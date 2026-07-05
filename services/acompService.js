import api from "./api";

export const registrarEvolucaoPaciente = async (consulta, evolucao) => {
    try{
        const criancaId = consulta.crianca.id;
        const profissionalId = consulta.profissional.id;
        //tenta obter
        const historico = await api.get(`/acompanhamentos/${criancaId}/${profissionalId}`);
        if(historico.data.data.length === 0){
            const resposta = await api.post(`/acompanhamentos/`, 
                    {
                    criancaId:criancaId,
                    profissionalId: profissionalId,
                    evolucao:  evolucao
                    }
            );
            return resposta.data;
        }else{
            const resposta = await api.put(`/acompanhamentos/${criancaId}/${profissionalId}`, {evolucao: evolucao});
            return resposta.data;
        }
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};

export const historicoPacienteConsulta = async (consulta) => {
    try{
        const criancaId = consulta.crianca.id;
        const profissionalId = consulta.profissional.id;
        //tenta obter
        const historico = await api.get(`/acompanhamentos/${criancaId}/${profissionalId}`);
        return historico.data;
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};