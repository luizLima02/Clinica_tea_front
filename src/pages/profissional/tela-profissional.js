import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "@/components/panels/Header";
import PainelPrincipal from "@/components/panels/PainelPrincipal";
import PainelLateral from "@/components/panels/PainelLateral"
import { consultaDia } from "@/services/vagaService";
import { getCriancasAndResponsaveis, atualizarNivelCrianca} from "@/services/criancaService";
import { getProfissionalById, getConsultasProfissionalDia } from "@/services/profissionalService";
import { registrarEvolucaoPaciente, historicoPacienteConsulta } from "@/services/acompService";
import { Spinner } from '@/components/ui/spinner';

import FormularioAtendimento from "@/components/forms/FormularioAtendimento";
import FormularioHistorico from "@/components/forms/FormularioHistorico";

import { iniciarFrequencia, alterarFrequenciaConsultaData, getFrequenciasConsultaDia, getFrequenciasConsulta } from "@/services/frequenciaServices";

import { VStack } from '@/components/ui/vstack';

export default function TelaProfissional() {
  const [consultaSelecionada, setConsultaSelecionada] = useState(null);
  const [consultasHoje, setConsultaData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historico, setHistorico] = useState([]);
  const [loadingHistorico, setLoadingHistorico] = useState(false);
  const [telaAtiva, setTela] = useState("principal");
  const [usuario, setUsuario] = useState(null);
  const [area, setArea] = useState("");
  const dia_Atual_formatado = () => {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, '0');
        const dia = String(hoje.getDate()).padStart(2, '0');
        const diaAtual = `${ano}-${mes}-${dia}`;
        return diaAtual;
  }

  const dia_semana = () => {
    const diasDaSemana = [
        "Domingo", "Segunda-feira", "Terca-feira", "Quarta-feira", 
        "Quinta-feira", "Sexta-feira", "Sabado"
    ];
    const hojeIndex = new Date().getDay();
    return diasDaSemana[hojeIndex];
  }

  const pegar_pacientes_dia = async () => {
    const dia = dia_semana();
    const consultas_dia = []
    //console.log("pegou");
    setLoading(true);
    try{
      const user = JSON.parse(localStorage.getItem('@Clinica:user'));
      setUsuario(user);
      setArea(user.area);
      const consultas = await getConsultasProfissionalDia(user.id, dia);
      for(const consulta of consultas.data){
        const crianca = await getCriancasAndResponsaveis(consulta.criancaId);
        const data_atual = dia_Atual_formatado();
        let status = "";
        try{
          const frequencia = await getFrequenciasConsultaDia(consulta.id, data_atual);
          status = frequencia.data.presenca;
        }catch(erro){
          if(erro.response.status === 404){
            status = "Aguardando";
            //console.log([consulta.id, data_atual, status]);
            const resposta = await iniciarFrequencia(consulta.id, data_atual, status);
          }
        }
        /* Formata a consulta */
        consultas_dia.push({
                            id: consulta.id,
                            profissional: {
                              id: user.id
                            },
                            crianca: {
                              id: crianca.data.id,
                              nome: crianca.data.nome,
                              nascimento: crianca.data.nascimento,
                              nivel: crianca.data.suporte || 0
                            },
                            responsavel: {
                              id: crianca.data.responsaveis[0].id,
                              nome: crianca.data.responsaveis[0].nome,
                              cpf: crianca.data.responsaveis[0].cpf
                            },
                            horario: consulta.horario,
                            statusFrequencia: status
        });                           
      }
      setConsultaData(consultas_dia);
      setLoading(false);
      //return consultas_dia;
    }catch(erro){
      if (erro.response) {
          const statusHttp = erro.response.status; 
          const mensagemServidor = erro.response.data.error || erro.response.data.message || "Falha na validação dos dados.";

          // Trata os códigos mais comuns
          if (statusHttp === 404) {
              setConsultaData([]);
          } 
          else if (statusHttp === 500) {
              alert(` Erro 500 (Erro no Servidor):\nProblema interno no banco de dados ou no servidor Node.js.`);
          } 
          else {
              alert(` Erro ${statusHttp}:\n${mensagemServidor}`);
          }
      }else if (erro.request) {
          alert("🌐 Erro de Conexão:\nO servidor não respondeu. Ele está ligado na porta correta?");
      } 
      else {
          alert(`❌ Erro interno:\n${erro.message}`);
      }
      setLoading(false);
    }
  };

  const alterarPresenca = async (id, presenca) => {
    setLoading(true);
    const data = dia_Atual_formatado();
    try{
      const resposta = await alterarFrequenciaConsultaData(id, data, presenca);
      pegar_pacientes_dia();
    }catch(erro){
      setLoading(true);
    }
    //console.log("Funcionou");
  };

  const obterHistorico = async (consulta) => {
    //console.log("historico");
    setTela("historico");
    setLoadingHistorico(true);
    try{
      //setLoadingHistorico(false);
      const hist = await historicoPacienteConsulta(consulta);
      //console.log(hist.data[0].evolucoes);
      setHistorico(hist.data[0].evolucoes);
    }catch(erro){
      if(erro.response){
        if(erro.response.status === 404){
          setTela("principal");
        }
      }
      setHistorico([]);
    }
    setLoadingHistorico(false);
  };

  
  const iniciar_atendimento = async (consulta) => {
    //console.log("inicie o atendimento");
    //console.log(consulta);
    alterarPresenca(consulta.id, "Em atendimento");
    setTela("atendimento");
  }

  const cancelarConsulta = async(consulta) => {
    //console.log("cancelar");
    alterarPresenca(consulta.id, "Aguardando");
    setTela("principal");
  }

  const registarEvolucao = async(consulta, formData) => {
    //console.log("registrado!");
    //alterarPresenca(consulta.id, "Aguardando");
    try{
      const resposta = await registrarEvolucaoPaciente(consulta, formData);
      await alterarPresenca(consulta.id, "Presente");
      //console.log(resposta);
    }catch(error){
      await alterarPresenca(consulta.id, "Aguardando");
    }
    setTela("principal");
  }
  
  const alterarNivelPaciente = async(consulta, nivel) => {
    //console.log(consulta.crianca.id);
    try{
      await atualizarNivelCrianca(consulta.crianca.id, nivel);
      await pegar_pacientes_dia()
    }catch(error){

    }
  }

  useEffect(() => { pegar_pacientes_dia(); }, []);
 
  return (
    <Box className="flex-1 h-screen bg-background-50 flex-col">
      {/*Header */}
       <Header/>
      {telaAtiva === "principal" && (
        /* (Painel Lateral e Principal) */
        <Box className="flex-1 flex-row overflow-y-auto">
          {/* O corpo da página vai ficar aqui */}
          <PainelLateral
                tipoUsuario="profissional"
                consultaSelecionada={consultaSelecionada}
                iniciar_atendimento={iniciar_atendimento}
                alterarNivelPaciente={alterarNivelPaciente}
                obterHistorico={obterHistorico}
            />
          {loading ? 
          <Box className="flex items-center justify-center w-full h-full bg-slate-100 rounded-lg">
              <Spinner className="" size="large" color="grey"/> 
          </Box>
          :
            <PainelPrincipal 
                tipoUsuario="profissional"
                consultaSelecionada={consultaSelecionada}
                setConsultaSelecionada={setConsultaSelecionada}
                consultasHoje={consultasHoje}
            />
            }
        </Box>
      )}
      {telaAtiva === "atendimento" && (
        <Box className="flex-1 p-8 overflow-y-auto">
          <FormularioAtendimento
              area={area}
              consultaSelecionada={consultaSelecionada}
              cancelarConsulta={cancelarConsulta}
              registarEvolucao={registarEvolucao}
          />
        </Box>
      )}
      {telaAtiva === "historico" && (
        loadingHistorico ?
        <Box className="flex items-center justify-center w-full h-full bg-slate-100 rounded-lg">
              <Spinner className="" size="large" color="grey"/> 
        </Box>
        :
        <Box className="flex-1 p-8 overflow-y-auto">
        {historico !== undefined && historico.length === 0 ? 
          (
          <Box className="w-full max-w-4xl mx-auto bg-gray-5 p-8 shadow-lg rounded-lg flex-col flex-none">
            {/* Titulo */}
              <VStack className="border-b border-gray-300 pb-4 mb-8 w-full">
                  <Text className="text-2xl font-bold text-gray-800">
                      {consultaSelecionada === null ? "" : consultaSelecionada.crianca.nome} não possui historico registrado.
                  </Text>
              </VStack>
              <Box className="w-full justify-end gap-4 mt-6 pt-6 border-t border-gray-200">
                  {/* Botão de Voltar */}
                  <Button variant="solid" action="primary" 
                      onPress={() => {setTela("principal")} }
                  >
                      <ButtonText>Voltar</ButtonText>
                  </Button>
              </Box>
          </Box>
          )
          :
          (
            <FormularioHistorico
            area={area}
            historico={historico}
            setTela={setTela}
            crianca={consultaSelecionada.crianca}
            />
          )
        }
          
        </Box>
      )}
    </Box>
  );
}