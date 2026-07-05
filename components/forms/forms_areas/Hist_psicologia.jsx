import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Input, InputField } from "@/components/ui/input";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Select, SelectTrigger, SelectInput, SelectIcon, SelectPortal,
  SelectBackdrop, SelectContent, SelectDragIndicatorWrapper,
  SelectDragIndicator, SelectItem,
} from "@/components/ui/select";
import {
  FormControl,
  FormControlLabel,
  FormControlError,
  FormControlErrorText,
  FormControlErrorIcon,
  FormControlHelper,
  FormControlHelperText,
  FormControlLabelText,
} from '@/components/ui/form-control';
import {
  Radio,
  RadioGroup,
  RadioIndicator,
  RadioLabel,
  RadioIcon,
} from '@/components/ui/radio';
import { CircleIcon } from '@/components/ui/icon';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Textarea, TextareaInput } from '@/components/ui/textarea';


export default function Hist_psicologia({historico, crianca, setTela}) {
  
  const router = useRouter();
  const [abaAtiva, setAbaAtiva] = useState(0);
  const [criancaSel, setCrianca] = useState(null);
  const [profissional, setProfissional] = useState(null);
  const [formData, setFormData] = useState({
    discurso: {
        atende: "0", sustenta: "0", comunica: "0",
        alterFala: "0", pobrezaExpr: "0", comment: ""
    },
    comportamento: {
        iteracao: "0", imita: "0", psicomotora: "0",
        agressividade: "0", aceitaRegra: "0", emocoes: "0", comment: ""
    },
    brincar: {
        engaja: "0", brinquedo: "0", coopera: "0",
        fazdeconta: "0", fanxreal: "0", comment: ""
    },
    cognicao: {
        explicacao: "0", curioso: "0", imaginacao: "0",
        perigo: "0", habilidade: "0", comment: ""
    }
  });


  const handleChangeDiscurso = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, discurso: { ...prev.discurso, [campo]: valor }
    }));
  };

  const handleChangeComportamento = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, comportamento: { ...prev.comportamento, [campo]: valor }
    }));
  };

  const handleChangeBrincar = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, brincar: { ...prev.brincar, [campo]: valor }
    }));
  };

  const handleChangeCognicao = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, cognicao: { ...prev.cognicao, [campo]: valor }
    }));
  };

  const formatarData = (dataISO) => {
    if (!dataISO) return "";
    
    // 1. Separa a data da hora no "T" (Fica com "2026-07-04")
    // 2. Separa ano, mês e dia pelo "-"
    const [ano, mes, dia] = dataISO.split('T')[0].split('-');
    
    // 3. Monta no padrão brasileiro
    return `${dia}/${mes}/${ano}`;
 };
  
  const setar_historico = async (historico, indice) => {
    setCrianca(crianca);
    setAbaAtiva(indice);
    const dataSelecionada = historico[parseInt(indice)].data;
    const selecionado = historico[parseInt(indice)].formulario;
    console.log(selecionado); 
    console.log(dataSelecionada);
    //discurso
    handleChangeDiscurso("atende"     , selecionado.discurso.atende.toString()); handleChangeDiscurso("sustenta"   , selecionado.discurso.sustenta.toString());
    handleChangeDiscurso("comunica"   , selecionado.discurso.comunica.toString()); handleChangeDiscurso("alterFala"  , selecionado.discurso.alterFala.toString()); 
    handleChangeDiscurso("pobrezaExpr", selecionado.discurso.pobrezaExpr.toString()); handleChangeDiscurso("comment"    , selecionado.discurso.comment);
    //comportamento
    handleChangeComportamento("iteracao"     , selecionado.comportamento.iteracao.toString());    handleChangeComportamento("imita"        , selecionado.comportamento.imita.toString());
    handleChangeComportamento("psicomotora"  , selecionado.comportamento.psicomotora.toString()); handleChangeComportamento("agressividade", selecionado.comportamento.agressividade.toString());
    handleChangeComportamento("aceitaRegra"  , selecionado.comportamento.aceitaRegra.toString()); handleChangeComportamento("emocoes"      , selecionado.comportamento.emocoes.toString());
    handleChangeComportamento("comment"      , selecionado.comportamento.comment);
    //brincar
    handleChangeBrincar("engaja", selecionado.brincar.engaja.toString());     handleChangeBrincar("brinquedo", selecionado.brincar.brinquedo.toString());
    handleChangeBrincar("coopera", selecionado.brincar.coopera.toString());   handleChangeBrincar("fazdeconta", selecionado.brincar.fazdeconta.toString());
    handleChangeBrincar("fanxreal", selecionado.brincar.fanxreal.toString()); handleChangeBrincar("comment", selecionado.brincar.comment);
    //cognicao
    handleChangeCognicao("explicacao", selecionado.cognicao.explicacao.toString());  handleChangeCognicao("curioso", selecionado.cognicao.curioso.toString());
    handleChangeCognicao("imaginacao", selecionado.cognicao.imaginacao.toString());  handleChangeCognicao("perigo", selecionado.cognicao.perigo.toString());
    handleChangeCognicao("habilidade", selecionado.cognicao.habilidade.toString());  handleChangeCognicao("comment", selecionado.cognicao.comment);
 } 
  
  useEffect(() => { setar_historico(historico, 0); }, []);
  
  return (
    /*Container*/
    <Box className="w-full max-w-4xl mx-auto bg-gray-5 p-8 shadow-lg rounded-lg flex-col flex-none">
    {/*<VStack className="w-full max-w-4xl mx-auto bg-gray-800 p-8 border border-gray-300 shadow-lg rounded-lg">*/}
       {/* Titulo */}
        <VStack className="border-b border-gray-300 pb-4 mb-8 w-full">
            <Text className="text-2xl font-bold text-gray-800">
                Historico de {criancaSel === null ? "" : criancaSel.nome}
            </Text>
            <Text className="text-sm text-gray-500">
                Ficha de evolução
            </Text>
        </VStack>
        <HStack className="border-b border-slate-600 mb-6 gap-4 overflow-x-auto">
            {historico.map((item, index) => {
            //o botão que está sendo desenhado agora é o selecionado ?
            const isAtivo = index === abaAtiva;
            return (
                <Button
                key={index} // Idealmente use item.id se o seu array tiver IDs únicos
                variant="link"
                onPress={() => setar_historico(historico, index)}
                // O Tailwind muda a borda de transparente para a cor primária se estiver ativo
                className={`rounded-none px-2 pb-2 border-b-2 transition-colors ${
                    isAtivo ? "border-primary-500" : "border-transparent hover:border-slate-400"
                }`}
                >
                <ButtonText 
                    className={isAtivo ? "text-primary-500 font-bold" : "text-slate-400 font-medium"}
                >
                    {formatarData(item.data) || `Aba ${index + 1}`}
                </ButtonText>
                </Button>
            );
            })}
        </HStack>
        {/* ==================================================================================== */}
        <Box className="w-full flex flex-col md:flex-col gap-10 mb-8">
        {/*<Box className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">*/}
            {/* ==========================================
                Formulario Psicologia
            ========================================== */}
            <VStack className="gap-6">
            {/*<Box className="flex-1 flex flex-col justify-start gap-6">*/}
                <Text className="text-lg font-semibold text-primary-600 border-b border-gray-200 pb-2">
                    Discurso/Linguagem/Comunicação
                </Text>
                {/* discurso linguagem comunicacao */}
                {/* Observacao DLC */}
                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Atende quando é chamado (olha, responde a solicitações).</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_atende" className="my-2" 
                        value={formData.discurso.atende} 
                        onChange={(valor) => handleChangeDiscurso("atende", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Sustenta contato visual.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_sustenta" className="my-2" 
                        value={formData.discurso.sustenta} 
                        onChange={(valor) => handleChangeDiscurso("sustenta", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Consegue comunicar o que quer (com gestos/palavras).</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_comunica" className="my-2" 
                        value={formData.discurso.comunica} 
                        onChange={(valor) => handleChangeDiscurso("comunica", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Presença de alterações na fala - mutismo, ecolalia, inversão pronominal, monotonia, dentre outras.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_fala" className="my-2" 
                        value={formData.discurso.alterFala} 
                        onChange={(valor) => handleChangeDiscurso("alterFala", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Pobreza expressiva.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_pobreza" className="my-2" 
                        value={formData.discurso.pobrezaExpr} 
                        onChange={(valor) => handleChangeDiscurso("pobrezaExpr", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl >
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Observação</FormControlLabelText>
                    </FormControlLabel>
                    <Textarea className="min-w-[200px] text-black">
                        <TextareaInput onChange={(valor) => handleChangeDiscurso("comment", valor)} placeholder="Observação..." />
                    </Textarea>
                </FormControl>
                {/* ----------------------------------------------------------------------------------------- */}
                {/* comportamento habilidades sociais */}
                <Text className="text-lg font-semibold text-primary-600 border-b border-gray-200 pb-2">
                    Comportamento/Habilidades Sociais
                </Text>
                {/* ----------------------------------------------------------------------------------------- */}
                {/* Observacao CHS */}

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Estabelece alguma interação.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_iteracao" className="my-2" 
                        value={formData.comportamento.iteracao} 
                        onChange={(valor) => handleChangeComportamento("iteracao", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Imita comportamentos.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_imita" className="my-2" 
                        value={formData.comportamento.imita} 
                        onChange={(valor) => handleChangeComportamento("imita", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Apresenta agitação psicomotora.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_psicomotora" className="my-2" 
                        value={formData.comportamento.psicomotora} 
                        onChange={(valor) => handleChangeComportamento("psicomotora", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Heteroagressividade e/ou autoagressividade.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_agressividade" className="my-2" 
                        value={formData.comportamento.agressividade} 
                        onChange={(valor) => handleChangeComportamento("agressividade", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Aceita regras e limites.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_aceitaRegra" className="my-2" 
                        value={formData.comportamento.aceitaRegra} 
                        onChange={(valor) => handleChangeComportamento("aceitaRegra", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Consegue perceber / identificar emoções nos outros.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_emocoes" className="my-2" 
                        value={formData.comportamento.emocoes} 
                        onChange={(valor) => handleChangeComportamento("emocoes", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Observação</FormControlLabelText>
                    </FormControlLabel>
                    <Textarea className="min-w-[200px] text-black">
                        <TextareaInput onChange={(valor) => handleChangeComportamento("comment", valor)} placeholder="Observação..." />
                    </Textarea>
                </FormControl>
                {/* ----------------------------------------------------------------------------------------- */}
                {/* brincar */}
                <Text className="text-lg font-semibold text-primary-600 border-b border-gray-200 pb-2">
                    Brincar
                </Text>
                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Se engaja em jogos/brincadeiras.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_engaja" className="my-2" 
                        value={formData.brincar.engaja} 
                        onChange={(valor) => handleChangeBrincar("engaja", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Faz uso funcional do brinquedo.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_brinquedo" className="my-2" 
                        value={formData.brincar.brinquedo} 
                        onChange={(valor) => handleChangeBrincar("brinquedo", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Brinca cooperativamente / alterna a vez.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_coopera" className="my-2" 
                        value={formData.brincar.coopera} 
                        onChange={(valor) => handleChangeBrincar("coopera", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Presença do “faz de conta”.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_fazdeconta" className="my-2" 
                        value={formData.brincar.fazdeconta} 
                        onChange={(valor) => handleChangeBrincar("fazdeconta", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Diferencia fantasia x realidade.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_fanxreal" className="my-2" 
                        value={formData.brincar.fanxreal} 
                        onChange={(valor) => handleChangeBrincar("fanxreal", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>
                
                {/* Observacao Brincar */}
                <FormControl isReadOnly>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Observação</FormControlLabelText>
                    </FormControlLabel>
                    <Textarea className="min-w-[200px] text-black">
                        <TextareaInput onChange={(valor) => handleChangeBrincar("comment", valor)} placeholder="Observação..." />
                    </Textarea>
                </FormControl>
                {/* ----------------------------------------------------------------------------------------- */}
                {/* capacidade cognitiva */}
                <Text className="text-lg font-semibold text-primary-600 border-b border-gray-200 pb-2">
                    Capacidade Cognitiva
                </Text>
                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Compreende explicações.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_explicacao" className="my-2" 
                        value={formData.cognicao.explicacao} 
                        onChange={(valor) => handleChangeCognicao("explicacao", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>É curioso, explora o ambiente.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_curioso" className="my-2" 
                        value={formData.cognicao.curioso} 
                        onChange={(valor) => handleChangeCognicao("curioso", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Demonstra imaginação.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_imaginacao" className="my-2" 
                        value={formData.cognicao.imaginacao} 
                        onChange={(valor) => handleChangeCognicao("imaginacao", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Tem noção do perigo.</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_perigo" className="my-2" 
                        value={formData.cognicao.perigo} 
                        onChange={(valor) => handleChangeCognicao("perigo", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>

                <FormControl isReadOnly>
                    <FormControlLabel>
                        <FormControlLabelText>Possui habilidades numa área do desenvolvimento (memoriza informações, faz cálculos, desenha bem etc.)</FormControlLabelText>
                    </FormControlLabel>
                    <RadioGroup name="radio_habilidade" className="my-2" 
                        value={formData.cognicao.habilidade} 
                        onChange={(valor) => handleChangeCognicao("habilidade", valor)}>
                        <HStack space="sm">
                        <Radio size="sm" value="0">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Ausente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="1">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Pouco Frequente</RadioLabel>
                        </Radio>
                        <Radio size="sm" value="2">
                            <RadioIndicator>
                            <RadioIcon as={CircleIcon} />
                            </RadioIndicator>
                            <RadioLabel>Muito Frequente</RadioLabel>
                        </Radio>
                        </HStack>
                    </RadioGroup>
                </FormControl>
                {/* Observacao cognitiva */}
                <FormControl isReadOnly>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Observação</FormControlLabelText>
                    </FormControlLabel>
                    <Textarea className="min-w-[200px] text-black">
                        <TextareaInput onChange={(valor) => handleChangeCognicao("comment", valor)} placeholder="Observação..." />
                    </Textarea>
                </FormControl>
            {/*</Box>*/}
            </VStack>
        </Box>
        
        {/* Botões Finais */}
        <Box className="w-full justify-end gap-4 mt-6 pt-6 border-t border-gray-200">
            {/* Botão de Voltar */}
            <Button variant="solid" action="primary" 
                onPress={() => {setTela("principal")} }
            >
                <ButtonText>Voltar</ButtonText>
            </Button>
        </Box>
    {/*</VStack>*/}
    </Box>
  );
}