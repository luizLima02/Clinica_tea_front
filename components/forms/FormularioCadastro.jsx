import { useRouter } from "next/router";
import { useState } from "react";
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
import { VStack } from '@/components/ui/vstack';


import { cadastrarCriancaCompleto } from "../../services/cadastroService";

export default function FormularioCadastro() {
   const router = useRouter();
  
  const [formData, setFormData] = useState({
    crianca: {
      nome: "", cpf: "", rg: "", sexo: "", suporte: "",
      nascimento: "", dataEntrada: "", dataSaida: "",
    },
    responsavel: {
      nome: "", cpf: "", rg: "", sexo: "",
      nascimento: "", email: "", telefone: "",
    },
    parentesco: {
        grau: "", contatoEmergencia: false, responsavelFinanceiro: false
    }
  });

  // Funções para atualizar os estados independentemente
  const handleChangeCrianca = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, crianca: { ...prev.crianca, [campo]: valor }
    }));
  };

  const handleChangeResponsavel = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, responsavel: { ...prev.responsavel, [campo]: valor }
    }));
  };

  const handleChangeParentesco = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, parentesco: { ...prev.parentesco, [campo]: valor }
    }));
  };

  const mascaraCpf = (valor) => {
    if (!valor) return "";
    
    // Remove tudo o que não for número
    let textoLimpo = valor.replace(/\D/g, ""); 
    
    // Limita a 11 dígitos numéricos
    if (textoLimpo.length > 11) {
      textoLimpo = textoLimpo.slice(0, 11);
    }

    // Aplica os pontos e o traço
    textoLimpo = textoLimpo.replace(/(\d{3})(\d)/, "$1.$2");
    textoLimpo = textoLimpo.replace(/(\d{3})(\d)/, "$1.$2");
    textoLimpo = textoLimpo.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    
    return textoLimpo;
  };

  
  // Prepara os dados para o formato exato que o Zod/Backend espera
  const handleSubmit = async () => {
    const payload = {
      dadosCrianca: {
        ...formData.crianca,
        nascimento: formData.crianca.nascimento,
        dataEntrada: formData.crianca.dataEntrada,
        sexo: formData.crianca.sexo ? parseInt(formData.crianca.sexo) : undefined,
        suporte: formData.crianca.suporte ? parseInt(formData.crianca.suporte) : undefined,
        cpf: formData.crianca.cpf || undefined,
        rg: formData.crianca.rg || undefined,
        dataSaida: formData.crianca.dataSaida || undefined,
      },
      dadosResponsavel: {
        ...formData.responsavel,
        nascimento: formData.responsavel.nascimento,
        sexo: formData.responsavel.sexo ? parseInt(formData.responsavel.sexo) : undefined,
        rg: formData.responsavel.rg || undefined,
        email: formData.responsavel.email || undefined,
        telefone: formData.responsavel.telefone || undefined,
      },
      dadosParentesco: {
        ...formData.parentesco,
        grau: formData.parentesco.grau,
        contatoEmergencia: formData.parentesco.contatoEmergencia || false,
        responsavelFinanceiro: formData.parentesco.responsavelFinanceiro || false
      }
    };
       
    //const resposta = await cadastrarCriancaCompleto(payload.dadosCrianca, payload.dadosResponsavel, payload.dadosParentesco);
    //const resposta = await api.post('/cadastro-completo', payload);
    //console.log("Resposta da api:", resposta); 
    // Aqui você chamará: api.post('/cadastro-completo', payload)
    try {
      // 1. Tenta fazer o cadastro
      const resposta = await cadastrarCriancaCompleto(payload.dadosCrianca, payload.dadosResponsavel, payload.dadosParentesco);
      console.log("Resposta da api:", resposta); 
      alert("Sucesso: Cadastro realizado perfeitamente!");
      router.push("/funcionario/tela-funcionario");
    } catch (erro) {
        
        if (erro.response) {
            
            const statusHttp = erro.response.status; 
            const mensagemServidor = erro.response.data.error || erro.response.data.message || "Falha na validação dos dados.";

            // Trata os códigos mais comuns
            if (statusHttp === 400) {
                alert(` Erro 400 (Dados Inválidos):\n${mensagemServidor}`);
            } 
            else if (statusHttp === 404) {
                alert(`Erro 404 (Não Encontrado):\nA rota do servidor não existe. Verifique o caminho da API.`);
            } 
            else if (statusHttp === 500) {
                alert(` Erro 500 (Erro no Servidor):\nProblema interno no banco de dados ou no servidor Node.js.`);
            } 
            else {
                alert(` Erro ${statusHttp}:\n${mensagemServidor}`);
            }

        } 
        // 3. Se tiver "request" mas não "response", a internet caiu ou o servidor (Node.js) está desligado
        else if (erro.request) {

            alert("🌐 Erro de Conexão:\nO servidor não respondeu. Ele está ligado na porta correta?");
        } 
        // 4. Erro na montagem do código do front-end
        else {
            alert(`❌ Erro interno:\n${erro.message}`);
        }
    }
  };

  return (
    /*Container*/
    <Box className="w-full max-w-4xl mx-auto bg-gray-5 p-8 shadow-lg rounded-lg flex-col flex-none">
    {/*<VStack className="w-full max-w-4xl mx-auto bg-gray-800 p-8 border border-gray-300 shadow-lg rounded-lg">*/}
       {/* Titulo */}
        <VStack className="border-b border-gray-300 pb-4 mb-8 w-full">
            <Text className="text-2xl font-bold text-gray-800">
                Cadastrar Nova Criança
            </Text>
            <Text className="text-sm text-gray-500">
                Preencha os dados da criança e do seu responsável.
            </Text>
        </VStack>
        <Box className="w-full flex flex-col md:flex-col gap-10 mb-8">
        {/*<Box className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">*/}
            {/* ==========================================
                Coluna 1: DADOS DA CRIANÇA
            ========================================== */}
            <VStack className="gap-6">
            {/*<Box className="flex-1 flex flex-col justify-start gap-6">*/}
                <Text className="text-lg font-semibold text-primary-600 border-b border-gray-200 pb-2">
                    Dados da Criança
                </Text>
                
                {/* Nome */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Nome Completo</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                        <InputField placeholder="Ex: João Silva" value={formData.crianca.nome} onChange={(e) => handleChangeCrianca("nome", e.target.value)} />
                    </Input>
                </FormControl>
                
                {/* Nascimento */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Data de Nascimento</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <input 
                        variant="outline" 
                        className="w-full h-full text-gray-500"
                        type="date"
                        value={formData.crianca.nascimento}
                        onChange={(e) => handleChangeCrianca("nascimento", e.target.value)}
                        />
                    </Input>
                </FormControl>

                {/* CPF */}
                <FormControl>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">CPF</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="123.456.789-10" maxLength={14} value={formData.crianca.cpf} onChange={(e) => handleChangeCrianca("cpf", mascaraCpf(e.target.value))} />
                    </Input>
                </FormControl>
                
                {/* RG */}
                <FormControl>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">RG</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Apenas números ou letras" value={formData.crianca.rg} onChange={(e) => handleChangeCrianca("rg", e.target.value)} />
                    </Input>
                </FormControl>
                
                {/* Sexo */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Sexo</FormControlLabelText>
                    </FormControlLabel>
                    <Select className="text-gray-800"  onValueChange={(valor) => handleChangeCrianca("sexo", valor)}>
                        <SelectTrigger variant="outline" size="md">
                            <SelectInput className="text-gray-800"  placeholder="Selecione..." />
                            <SelectIcon className="mr-3 text-gray-800">▼</SelectIcon>
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectBackdrop />
                            <SelectContent>
                            <SelectItem  label="Masculino" value="1" />
                            <SelectItem  label="Feminino" value="2" />
                            </SelectContent>
                        </SelectPortal>
                    </Select>
                </FormControl>
                
                {/* Suporte 
                <FormControl>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Nível de Suporte</FormControlLabelText>
                    </FormControlLabel>
                    <Select className="text-gray-800" onValueChange={(valor) => handleChangeCrianca("suporte", valor)}>
                        <SelectTrigger variant="outline" size="md">
                            <SelectInput placeholder="Selecione o nível..." />
                            <SelectIcon className="mr-3 text-gray-500">▼</SelectIcon>
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectBackdrop />
                            <SelectContent>
                            <SelectItem label="Nível 1 (Leve)" value="1" />
                            <SelectItem label="Nível 2 (Moderado)" value="2" />
                            <SelectItem label="Nível 3 (Severo)" value="3" />
                            </SelectContent>
                        </SelectPortal>
                    </Select>
                </FormControl>
                */}
                {/* Data Entrada */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Data de Entrada</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <input 
                        variant="outline" 
                        className="w-full h-full text-gray-500"
                        type="date"
                        value={formData.crianca.dataEntrada} 
                        onChange={(e) => handleChangeCrianca("dataEntrada", e.target.value)} 
                    />
                    </Input>
                </FormControl>
            {/*</Box>*/}
            </VStack>
            {/* ==========================================
                Coluna 2: DADOS DO RESPONSÁVEL
            ========================================== */}
            <VStack className="gap-6">
            {/*<Box className="flex-1 flex flex-col justify-start gap-4">*/}
                <Text className="text-lg font-semibold text-amber-600 border-b border-gray-200 pb-2 mb-4">
                    Dados do Responsável
                </Text>
                
                {/* Nome */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Nome do Responsável</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Ex: Maria Silva" value={formData.responsavel.nome} onChange={(e) => handleChangeResponsavel("nome", e.target.value)} />
                    </Input>
                </FormControl>
                
                {/* Nascimento */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Data de Nascimento</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <input 
                        variant="outline" 
                        className="w-full h-full text-gray-500"
                        type="date"
                        value={formData.responsavel.nascimento} 
                        onChange={(e) => handleChangeResponsavel("nascimento", e.target.value)} 
                    />
                    </Input>
                </FormControl>
                
                {/* CPF */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">CPF</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="123.456.789-10" maxLength={14} value={formData.responsavel.cpf} onChange={(e) => handleChangeResponsavel("cpf", mascaraCpf(e.target.value))} />
                    </Input>
                </FormControl> 
                
                {/* RG */}
                <FormControl>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">RG</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Documento de Identidade" value={formData.responsavel.rg} onChange={(e) => handleChangeResponsavel("rg", e.target.value)} />
                    </Input>
                </FormControl>
                
                {/* Sexo */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Sexo</FormControlLabelText>
                    </FormControlLabel>
                    <Select className="text-gray-800" onValueChange={(valor) => handleChangeResponsavel("sexo", valor)}>
                        <SelectTrigger variant="outline" size="md">
                            <SelectInput placeholder="Selecione..." />
                            <SelectIcon className="mr-3 text-gray-500">▼</SelectIcon>
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectBackdrop />
                            <SelectContent>
                            <SelectItem label="Masculino" value="1" />
                            <SelectItem label="Feminino" value="2" />
                            </SelectContent>
                        </SelectPortal>
                    </Select>
                </FormControl>
                
                {/* Email */}
                <FormControl>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">E-mail</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField type="email" placeholder="exemplo@dominio.com" value={formData.responsavel.email} onChange={(e) => handleChangeResponsavel("email", e.target.value)} />
                    </Input>
                </FormControl>
                
                {/* Telefone */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Telefone</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Ex: 85 912345678" value={formData.responsavel.telefone} onChange={(e) => handleChangeResponsavel("telefone", e.target.value)} />
                    </Input>
                </FormControl>

                {/*===============================================
                                PARENTESCO
                 ================================================*/}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Parentesco</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Ex: Pai" value={formData.parentesco.grau} onChange={(e) => handleChangeParentesco("grau", e.target.value)} />
                    </Input>
                </FormControl>
            </VStack>
        </Box>
        
        {/* Botões Finais */}
        <Box className="w-full justify-end gap-4 mt-6 pt-6 border-t border-gray-200">
            {/* Botão de Voltar */}
            <Button className="text-gray-800" variant="outline" action="secondary" onPress={() => router.push("/funcionario/tela-funcionario")}>
                <ButtonText>Cancelar</ButtonText>
            </Button>
            <Button variant="solid" action="primary" onPress={handleSubmit}>
                <ButtonText>Salvar Cadastro Integrado</ButtonText>
            </Button>
        </Box>
    {/*</VStack>*/}
    </Box>
  );
}