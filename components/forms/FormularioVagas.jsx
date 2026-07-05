import { useRouter } from "next/router";
import { useState } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField } from "@/components/ui/input";
import { Button, ButtonText, ButtonSpinner } from "@/components/ui/button";
import { FormControl, FormControlLabel, FormControlLabelText } from "@/components/ui/form-control";
import { Alert, AlertText } from '@/components/ui/alert';
import {
  Select, SelectTrigger, SelectInput, SelectIcon, SelectPortal,
  SelectBackdrop, SelectContent, SelectItem,
} from "@/components/ui/select";

//* Responsaveis Services */
import { 
        getResponsavelByCpf, 
        getCriancasFromResponsavel 
} from '../../services/responsaveisServices'
/** Profissionais Services */
import {
    getProfissionaisByArea
} from '../../services/profissionalService'
/**
 *  VAGAS Services
 */
import { 
  alocarVaga,
  consultaProfissionalDia 
} from '../../services/vagaService'



export default function FormularioVagas() {
  const router = useRouter();

  //estados de alerta
  const [alertaCPF, setAlarmCPF] = useState(false);
  const [alertaMedico, setAlarmMedico] = useState(false);
  // Controle de Fluxo
  const [etapa, setEtapa] = useState(1);
  const [loading, setLoading] = useState(false);

  // Etapa 1
  const [cpfResponsavel, setCpfResponsavel] = useState("");
  const [dependentes, setDependentes] = useState([]);
  const [dependenteSelecionado, setDependenteSelecionado] = useState(null);

  // Estados: Etapa 2
  const [areaAtuacao, setAreaAtuacao] = useState("");
  const [dataConsulta, setDataConsulta] = useState("");
  const [horarioConsulta, setHorarioConsulta] = useState("");
  const [profissionais, setProfissionais] = useState([]);
  const [profissionalSelecionado, setProfissionalSelecionado] = useState(null);
  
  //------------------ Funcoes auxiliares -----------------//

  // Máscara de CPF enquanto digita
  const mascaraCPF = (valor) => {
    if (!valor) return "";
    let textoLimpo = valor.replace(/\D/g, ""); 
    if (textoLimpo.length > 11) textoLimpo = textoLimpo.slice(0, 11);
    textoLimpo = textoLimpo.replace(/(\d{3})(\d)/, "$1.$2");
    textoLimpo = textoLimpo.replace(/(\d{3})(\d)/, "$1.$2");
    textoLimpo = textoLimpo.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    return textoLimpo;
  };

  //exibir alerta Cpf
  const alertMsgCPF = () => {
    return (
        <Alert className="gap-3 bg-destructive/10 border-destructive/20 border-amber-800">
            <AlertText className="text-amber-800" size="sm" >
            CPF não cadastrado ou não possui dependentes.
            </AlertText>
        </Alert>
    )
  };

   const alertMsgMedico = () => {
    return (
        <Alert className="gap-3 bg-destructive/10 border-destructive/20 border-amber-800">
            <AlertText className="text-amber-800" size="sm" >
              Não tem profissionais cadastrados nessa area.
            </AlertText>
        </Alert>
    )
  };

  const gerarHorarios = () => {
    const lista = [];
    for (let i = 7; i <= 20; i++) {
      lista.push(`${i.toString().padStart(2, '0')}:00`);
    }
    return lista;
  };


  //------------------ Funcoes Handle - 1 etapa-----------------//
  // Passo 1: Buscar dependentes no Back-end pelo CPF
  const handleBuscarDependentes = async () => {
    setAlarmCPF(false);
    setLoading(true);
    if (cpfResponsavel.length !== 14) {
      return;
    }
    try {
        const responsavel = await getResponsavelByCpf(cpfResponsavel);
        console.log(responsavel);
        const criancas = await getCriancasFromResponsavel(responsavel.id);
        console.log(criancas);
        setDependentes(criancas);
        setLoading(false);
    } catch (erro) {
      setDependentes([]);
      setLoading(false);
      setAlarmCPF(true);
    }
  };

  // Passo 2: Selecionar o dependente e ir para a Próxima Etapa
  const handleSelecionarDependente = (dependente) => {
    setDependenteSelecionado(dependente);
    setEtapa(2); 
  };

  //------------------ Funcoes Handle - 2 etapa-----------------//
  const handleBuscarProfissionais = async (area, data, hora ) => {
    setAlarmMedico(false);
    setLoading(true);
    setProfissionais([]);
    try{
      const profissionais = await getProfissionaisByArea(area);  
      if(profissionais.data.length === 0){
        setAlarmMedico(true);
        setLoading(false);
        return;
      }
      const profissionais_disponiveis = [];
      for (const profissional of profissionais.data){
        const consultas = await consultaProfissionalDia(profissional.id, data);
        const vagaOcupada = consultas.data.some(op => op.horario === hora);
        if(!vagaOcupada){
          profissionais_disponiveis.push(profissional);
        }
      }

      setProfissionais(profissionais_disponiveis);
      setLoading(false);
      
    } catch(erro){
      setProfissionais([]);
      setLoading(false);
      setAlarmMedico(true);
    }
  };

  const handleSelecionarProfissional = (profissional) => {
    setProfissionalSelecionado(profissional);
    setEtapa(3);
  };

  const marcarConsulta = async (crianca, profissional, data, horario) => {
    try {
      const hoje = new Date();
      const ano = hoje.getFullYear();
      const mes = String(hoje.getMonth() + 1).padStart(2, '0');
      const dia = String(hoje.getDate()).padStart(2, '0');
      const dataCadastro = `${ano}-${mes}-${dia}`;
      const dados_vagas = {
          criancaId: crianca.id,
          profissionalId: profissional.id,
          inicio: dataCadastro,
          dia: data,
          horario: horario
      };
      console.log(dados_vagas);
      const resposta = await alocarVaga(dados_vagas);
      alert("Vaga alocada com sucesso!");
      router.push("/funcionario/tela-funcionario");
      
    } catch (error) {

      alert("Erro ao alocar vaga!.");
      
    }
  };

  return (
    <Box className="w-full max-w-2xl mx-auto bg-white-800 p-8 shadow-lg rounded-lg flex-col flex-none mt-10">
      
      {/* Cabeçalho */}
      <VStack className="border-b border-gray-600 pb-4 mb-6 w-full">
        <Text className="text-2xl font-bold text-amber-800">Alocação de Vagas</Text>
        <Text className="text-sm text-gray-400">
          Etapa {etapa} de 3 — {etapa === 1 ? "Identificação do Paciente" : 
                                etapa === 2 ? "Selecionar Profissional" :
                                "Confirmação"
                                }
        </Text>
      </VStack>

      {/* ==========================================
          ETAPA 1: BUSCAR RESPONSÁVEL E ESCOLHER DEPENDENTE
      ========================================== */}
      {etapa === 1 && (
        <VStack className="gap-6">
          <Text className="text-lg font-semibold text-primary-400">
            1. Informe o CPF do Responsável
          </Text>
          
          <HStack className="items-end gap-4 w-full">
            <FormControl isRequired className="flex-1">
              <FormControlLabel mb="$1">
                <FormControlLabelText className="text-sm font-medium text-gray">CPF do Responsável</FormControlLabelText>
              </FormControlLabel>
              <Input variant="outline" size="md">
                <InputField 
                  placeholder="000.000.000-00" 
                  maxLength={14} 
                  value={cpfResponsavel} 
                  onChange={(e) => setCpfResponsavel(mascaraCPF(e.target.value))} 
                  className="text-gray-800"
                />
              </Input>
            </FormControl>
            <Button 
              variant="solid" 
              action="primary" 
              onPress={handleBuscarDependentes} 
              isDisabled={loading || cpfResponsavel.length < 14}
            >
              {loading ? <ButtonSpinner /> : <ButtonText>Buscar</ButtonText>}
            </Button>
          </HStack>

          {/* Lista de Dependentes Encontrados */}
          {dependentes.length > 0 && (
            <VStack className="mt-6 gap-3 border border-gray-600 p-4 rounded-lg bg-slate-500">
              <Text className="text-sm text-white-800 mb-2">
                Selecione a criança para alocar a vaga:
              </Text>
              
              {dependentes.map((dep) => (
                <Button 
                  key={dep.id}
                  variant="outline" 
                  action="secondary"
                  className="justify-start border-gray-600 bg-slate-800 hover:bg-slate-700"
                  onPress={() => handleSelecionarDependente(dep)}
                >
                  <ButtonText className="text-white font-medium">
                    {dep.nome} — {dep.nascimento.split('-').reverse().join('/')}
                  </ButtonText>
                </Button>
              ))}
            </VStack>
          )}
          {alertaCPF ? alertMsgCPF() : ""}
          <Button variant="link" onPress={() => router.push("/funcionario/tela-funcionario")} className="self-start mt-4">
            <ButtonText className="text-gray-400">sair</ButtonText>
          </Button>
        
        </VStack>
      )}
      {/* ==========================================
          ETAPA 2: SELECIONAR DIA ATENDIMENTO
      ========================================== */}
      {etapa === 2 && (
        <VStack className="gap-6">
          <Text className="text-lg font-semibold text-primary-400">
            2. Critérios de Agendamento
          </Text>
          
          <Text className="text-sm text-gray-700 bg-gray-200 p-3 rounded-md border border-gray-600">
             Paciente selecionado: <Text className="font-bold text-amber-500">{dependenteSelecionado?.nome}</Text>
          </Text>

          {/* Filtros */}
          <VStack className="gap-4">
            <FormControl isRequired>
              <FormControlLabel mb="$1">
                <FormControlLabelText className="text-sm font-medium text-black">Área de Atuação</FormControlLabelText>
              </FormControlLabel>
              <Select className="text-gray-700" onValueChange={setAreaAtuacao}>
                <SelectTrigger variant="outline" size="md">
                  <SelectInput placeholder="Ex: Psicologia" className="text-gray-700" />
                  <SelectIcon className="mr-3 text-black">▼</SelectIcon>
                </SelectTrigger>
                <SelectPortal>
                  <SelectBackdrop />
                  <SelectContent>
                    <SelectItem label="Fonoaudiologia" value="fonoaudiologia" />
                    <SelectItem label="Psicologia" value="psicologia" />
                    <SelectItem label="Terapia Ocupacional" value="terapia_ocupacional" />
                  </SelectContent>
                </SelectPortal>
              </Select>
            </FormControl>

            <HStack className="gap-4">
              <FormControl isRequired className="flex-1">
                <FormControlLabel mb="$1">
                  <FormControlLabelText className="text-sm font-medium">Dia da Semana</FormControlLabelText>
                </FormControlLabel>
                <Select className="text-black" onValueChange={setDataConsulta}>
                  <SelectTrigger variant="outline" size="md">
                    <SelectInput placeholder="Ex: Segunda-feira" />
                    <SelectIcon className="mr-3 text-gray-800">▼</SelectIcon>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent>
                      <SelectItem label="Domingo" value="Domingo" />
                      <SelectItem label="Segunda-Feira" value="Segunda-feira" />
                      <SelectItem label="Terça-Feira" value="Terca-feira" />
                      <SelectItem label="Quarta-Feira" value="Quarta-feira" />
                      <SelectItem label="Quinta-Feira" value="Quinta-feira" />
                      <SelectItem label="Sexta-Feira" value="Sexta-feira" />
                      <SelectItem label="Sabado" value="Sabado"/>
                    </SelectContent>
                  </SelectPortal>
                </Select>
              </FormControl>

              <FormControl isRequired className="flex-1">
                <FormControlLabel mb="$1">
                  <FormControlLabelText className="text-sm font-medium">Horário</FormControlLabelText>
                </FormControlLabel>
                <Select className="text-black" onValueChange={setHorarioConsulta}>
                  <SelectTrigger variant="outline" size="md">
                    <SelectInput placeholder="00:00" />
                    <SelectIcon className="mr-3 text-gray-800">▼</SelectIcon>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent>
                      {/* Gera as opções dinamicamente */}
                      {gerarHorarios().map((hora) => (
                        <SelectItem key={hora} label={hora} value={hora} />
                      ))}
                    </SelectContent>
                  </SelectPortal>
                </Select>
              </FormControl>
            </HStack>
            
            {/* Botão de Busca da Etapa 2 */}
            <Button 
              variant="solid" 
              action="primary" 
              className="mt-2"
              onPress={() => handleBuscarProfissionais(areaAtuacao, dataConsulta, horarioConsulta)} 
              isDisabled={!areaAtuacao || !dataConsulta || !horarioConsulta || loading}
            >
              {loading ? <ButtonSpinner /> : <ButtonText>Buscar Profissionais Disponíveis</ButtonText>}
            </Button>
          </VStack>

          {/* Lista de Médicos Retornados */}
          {profissionais.length > 0 && (
            <VStack className="mt-6 gap-3 border border-gray-600 p-4 rounded-lg bg-slate-500">
              <Text className="text-sm text-white mb-2">
                Profissionais disponíveis nesse horário:
              </Text>
              
              {profissionais.map((prof) => (
                <Button 
                  key={prof.id}
                  variant="outline" 
                  action="secondary"
                  className="justify-between border-gray-600 bg-slate-800 hover:bg-slate-700"
                  onPress={() => handleSelecionarProfissional(prof)}
                >
                  <ButtonText className="text-white font-medium">{prof.nome}</ButtonText>
                  <Text className="text-xs text-gray-400">{prof.crm}</Text>
                </Button>
              ))}
            </VStack>
          )}

          {alertaMedico ? alertMsgMedico() : ""}

          <Button variant="link" onPress={() => {
            setEtapa(1); setAreaAtuacao(""); setDataConsulta(""); setHorarioConsulta("");
            setProfissionais([]); setProfissionalSelecionado(null);
            
          }} className="self-start mt-2">
            <ButtonText className="text-gray-400">← Voltar para etapa anterior</ButtonText>
          </Button>
          <Button variant="link" onPress={() => router.push("/funcionario/tela-funcionario")} className="self-start mt-4">
            <ButtonText className="text-gray-400">sair</ButtonText>
          </Button>
        </VStack>
        
      )}
      {/* ==========================================
          ETAPA 3: (CONFIRMAÇÃO)
      ========================================== */}
      {etapa === 3 && (
        <VStack className="gap-1">
          <Text className="text-lg font-semibold text-red-500">
            Marcar consulta com {profissionalSelecionado?.nome} marcado para {dependenteSelecionado?.nome}.
          </Text>
          <Text className="text-lg font-semibold text-red-500">
            Toda {dataConsulta} as {horarioConsulta}
          </Text>
          <Text className="text-black">
            
          </Text>
          <Button 
              variant="solid" 
              action="primary" 
              className="mt-2"
              onPress={() => marcarConsulta(dependenteSelecionado, profissionalSelecionado, dataConsulta, horarioConsulta)} 
              isDisabled={!profissionalSelecionado || !dependenteSelecionado || !dataConsulta || !horarioConsulta || loading}
            >
              {loading ? <ButtonSpinner /> : <ButtonText>Marcar Consulta</ButtonText>}
            </Button>
          <VStack className="gap-1">
            <Button variant="link" onPress={() => { 
              setEtapa(2); setAlarmCPF(false); setAlarmMedico(false); setProfissionais([]); setProfissionalSelecionado(null);}
            }
              className="self-start mt-4">
                <ButtonText className="text-gray-400">voltar</ButtonText>
            </Button>
            <Button variant="link" onPress={() => { 
              setEtapa(1); setAlarmCPF(false); setAlarmMedico(false);
              setCpfResponsavel(""); setDependentes([]); setDependenteSelecionado(null);
              setAreaAtuacao(""); setDataConsulta(""); setHorarioConsulta(""); setProfissionais([]); setProfissionalSelecionado(null);}}
              className="self-start mt-4">
                <ButtonText className="text-gray-400">← Voltar e escolher outra criança</ButtonText>
            </Button>
            <Button variant="link" onPress={() => router.push("/funcionario/tela-funcionario")} className="self-start mt-4">
              <ButtonText className="text-gray-400">sair</ButtonText>
            </Button>
          
          </VStack>
        </VStack>
      )}
    </Box>
  );
}