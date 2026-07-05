import api from "./api";

export const cadastrarCriancaCompleto = async (dadosCrianca, dadosResponsavel, dadosParentesco) => {
    try{
        //console.log(dadosResponsavel);
        const resposta_crianca = await api.post('/criancas', dadosCrianca);
        //console.log(resposta_crianca.data);
        //return resposta_crianca.data;
        //console.log(dadosResponsavel);
        const resposta_responsavel = await api.post('/responsaveis', dadosResponsavel);
        //console.log(resposta_responsavel.data);
        //return resposta_responsavel.data;
        if(resposta_crianca.data.success == true && resposta_responsavel.data.success == true){
            //console.log("Sucesso!");
            const id_Crianca = resposta_crianca.data.data.id;
            const id_Responsavel = resposta_responsavel.data.data.id;;
            const resposta = await api.post(`/vincular/crianca/${id_Crianca}/responsavel/${id_Responsavel}`, dadosParentesco);
            return resposta.data;
        }else{
            const erro_resp = resposta_responsavel.data.success ? '' : resposta_responsavel.data.error;
            const erro_crian = resposta_crianca.data.success    ? '' : resposta_crianca.data.error;
            return{ success: false,
                    error:`${erro_crian}. ${erro_resp}.`
                };
        }
    }catch (error) {
        //return {error: error.response?.data?.error || "Erro desconhecido ao conectar com o servidor."};
        throw error;
    }
};