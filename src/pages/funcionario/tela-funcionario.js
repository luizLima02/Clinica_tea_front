import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { useState, useEffect } from "react";
import Header from "@/components/panels/Header";
import PainelPrincipal from "@/components/panels/PainelPrincipal";
import PainelLateral from "@/components/panels/PainelLateral"
import { consultaDia } from "@/services/vagaService";//"../../src/services/vagaService";
import { getCriancasAndResponsaveis } from "@/services/criancaService";//"../../src/services/criancaService";
import { getProfissionalById } from "@/services/profissionalService"; //"../../src/services/profissionalService";
import { Spinner } from '@/components/ui/spinner';
import { Portal } from '@/components/ui/portal';
import { CloseIcon } from '@/components/ui/icon';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableData 
} from "@/components/ui/table";
import { iniciarFrequencia, alterarFrequenciaConsultaData, getFrequenciasConsultaDia, getFrequenciasConsulta } from "@/services/frequenciaServices";

export default function TelaFuncionario() {
  const [consultaSelecionada, setConsultaSelecionada] = useState(null);
  const [consultasHoje, setConsultaData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showHistory, setOpenHistory] = useState(false);
  const [historico, setHistorico] = useState([]);
  const [historicoCarregado, setHistoricoCarregado] = useState(false);
  const [loadingHistorico, setLoadingHistorico] = useState(false);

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
    setLoading(true);
    try{
      const consultas = await consultaDia(dia);
      for(const consulta of consultas.data){
        const crianca = await getCriancasAndResponsaveis(consulta.criancaId);
        const profissional = await getProfissionalById(consulta.profissionalId);
        const data_atual = dia_Atual_formatado();
        let status = "";
        try{
          const frequencia = await getFrequenciasConsultaDia(consulta.id, data_atual);
          status = frequencia.data.presenca;
        }catch(erro){
          if(erro.response.status === 404){
            status = "Aguardando";
            //.log([consulta.id, data_atual, status]);
            await iniciarFrequencia(consulta.id, data_atual, status);
          }
        }
        /* Formata a consulta */
        consultas_dia.push({
                            id: consulta.id,
                            crianca: {
                              id: crianca.data.id,
                              nome: crianca.data.nome,
                              nascimento: crianca.data.nascimento
                            },
                            responsavel: {
                              id: crianca.data.responsaveis[0].id,
                              nome: crianca.data.responsaveis[0].nome,
                              cpf: crianca.data.responsaveis[0].cpf
                            },
                            profissional: {
                              id: profissional.data.id,
                              nome: profissional.data.nome,
                              area: profissional.data.area,
                              cpf: profissional.data.cpf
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

  const registrarFalta = async (id) => {
    setLoading(true);
    const data = dia_Atual_formatado();
    const presenca = "Falta";
    try{
      const resposta = await alterarFrequenciaConsultaData(id, data, presenca);
      pegar_pacientes_dia();
    }catch(erro){
      setLoading(true);
    }
    //console.log("Funcionou");
  };

  const alterarPresenca = async (id, presenca) => {
    setLoading(true);
    const data = dia_Atual_formatado();
    try{
      await alterarFrequenciaConsultaData(id, data, presenca);
      pegar_pacientes_dia();
    }catch(erro){
      setLoading(true);
    }
    //console.log("Funcionou");
  };

  const obterHistorico = async (consulta) => {
    const frequencia_crianca = [];
    setLoadingHistorico(true);
    setHistoricoCarregado(true);
    try{
      const id = consulta.id;
      //console.log(id);
      const frequencia = await getFrequenciasConsulta(id);
      //console.log("frequencia");
      //console.log(frequencia.data);
      for(const f of frequencia.data){
        frequencia_crianca.push({
                  crianca_nome: consulta.crianca.nome,
                  profissional_nome: consulta.profissional.nome,
                  diaAtendimento: f.diaAtendimento,
                  presenca: f.presenca
        });           
      }
      setHistorico(frequencia_crianca);
      setLoadingHistorico(false);

    }catch(erro){
      if(erro.response){
        if(erro.response.status === 404){
          setHistoricoCarregado(true);
        }
      }
      setHistorico([]);
    }
    setLoadingHistorico(false);
  };
    
  useEffect(() => { pegar_pacientes_dia(); }, []);
  
  return (
    <Box className="flex-1 h-screen bg-background-50 flex-col">
      {/*Header */}
       <Header/>
      {/* (Painel Lateral e Principal) */}
      <Box className="flex-1 flex-row">
         {/* O corpo da página vai ficar aqui */}
         <PainelLateral
            tipoUsuario="funcionario"
            consultaSelecionada={consultaSelecionada}
            registrarFalta={registrarFalta}
            alterarPresenca={alterarPresenca}
            setOpenHistory={setOpenHistory}
         />
         {loading ? 
         <Box className="flex items-center justify-center w-full h-full bg-slate-100 rounded-lg">
            <Spinner className="" size="large" color="grey"/> 
         </Box>
         :
          <PainelPrincipal 
              tipoUsuario="funcionario"
              consultaSelecionada={consultaSelecionada}
              setConsultaSelecionada={setConsultaSelecionada}
              consultasHoje={consultasHoje}
          />
          }
      </Box>
      <Portal isOpen={showHistory && (consultaSelecionada != null)} 
      className="justify-center items-center">
          {showHistory && consultaSelecionada != null && !historicoCarregado  ?  obterHistorico(consultaSelecionada) : ""}
          {/* Mudamos para flex-col (vertical) e adicionamos 'relative' para o botão de fechar */}
          {/** "w-full h-[350px] overflow-y-auto border border-gray-700 rounded-lg bg-slate-800" */}
          <Box className="relative w-2/3 h-2/3 py-8 px-6 overflow-y-auto border border-gray-700 rounded-lg bg-slate-800">
            {/* Botão Fechar (O 'z-10' garante que ele fique acima do texto se o scroll subir) */}
            <Button
              size="default"
              className="bg-slate-100 w-8 h-8 px-1 absolute top-3 right-3 z-10"
              variant="outline"
              onPress={() => {setOpenHistory(false); setHistoricoCarregado(false)}}
            >
              <ButtonIcon as={CloseIcon} />
            </Button>

            <Text className="text-white text-xl font-bold mb-4 text-center">
              Histórico
            </Text>
            
            <Table className="w-full">
              <TableHeader className="bg-white-800 border-white-700 rounded-lg">
                <TableRow className="bg-white-400">
                  <TableHead className="text-center text-white font-semibold">Criança</TableHead>
                  <TableHead className="text-center text-white font-semibold">Profissional</TableHead>
                  <TableHead className="text-center text-white font-semibold">Data</TableHead>
                  <TableHead className="text-center text-white font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* 2. ÁREA DE SCROLL */}
                {loadingHistorico ? 
                  <TableRow>
                    <TableData colSpan={4} className="py-8 text-center text-gray-500 text-lg">
                        <Spinner className="" size="large" color="grey"/> 
                    </TableData>
                  </TableRow>
                  :
                  (historico.length === 0 ? 
                        (
                        <TableRow>
                          <TableData colSpan={4} className="py-8 text-center text-gray-500 text-lg">
                            Sem Historico Disponivel!
                          </TableData>
                        </TableRow>
                        )
                    : 
                      historico.map((item) => (
                        <TableRow key={item} className="shrink-0 bg-slate-600 p-3 rounded-md gap-5">
                          <TableData className="text-white font-sm  text-center">{item.crianca_nome}</TableData>
                          <TableData className="text-white font-sm  text-center">{item.profissional_nome}</TableData>
                          <TableData className="text-white font-sm  text-center">{item.diaAtendimento}</TableData>
                          <TableData className="text-white font-sm  text-center">{item.presenca}</TableData>
                        </TableRow>
                      ))
                    )
                }
              </TableBody>
            </Table>
          </Box>
      </Portal>
    </Box>
  );
}