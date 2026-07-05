import { useRouter } from "next/router";
import { useState } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Input, InputField } from "@/components/ui/input";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Select, SelectTrigger, SelectInput, SelectIcon, SelectPortal,
  SelectBackdrop, SelectContent, SelectItem,
} from "@/components/ui/select";
import {
  FormControl,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { VStack } from '@/components/ui/vstack';

import { cadastrarProfissional } from "../../services/profissionalService";

export default function FormularioProfissional() {
   const router = useRouter();
  
  const [formData, setFormData] = useState({
    profissional: {
        nome: "", cpf: "", 
        registro: "", area: "", 
        sexo: "", senha: "", 
    },
  });

  // Funções para atualizar os estados independentemente
  const handleChange = (campo, valor) => {
    setFormData((prev) => ({
      ...prev, profissional: { ...prev.profissional, [campo]: valor }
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
      dadosProfissional: {
        ...formData.profissional,
        sexo: formData.profissional.sexo ? parseInt(formData.profissional.sexo) : undefined,
        cpf: formData.profissional.cpf || undefined,
        registro: formData.profissional.registro || undefined,
        senha: formData.profissional.senha || formData.profissional.cpf
      },
    };
       
    try {
      // 1. Tenta fazer o cadastro
      const resposta = await cadastrarProfissional(payload.dadosProfissional);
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
                Cadastrar Novo Profissional
            </Text>
            <Text className="text-sm text-gray-500">
                Preencha os dados do profissional.
            </Text>
        </VStack>
        <Box className="w-full flex flex-col md:flex-col gap-10 mb-8">
        {/*<Box className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">*/}
            {/* ==========================================
                        Dados PROFISSIONAL
            ========================================== */}
            <VStack className="gap-6">
            {/*<Box className="flex-1 flex flex-col justify-start gap-6">*/}
                <Text className="text-lg font-semibold text-primary-600 border-b border-gray-200 pb-2">
                    Dados do Profissional
                </Text>
                
                {/* Nome */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Nome Completo</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                        <InputField placeholder="Ex: João Silva" value={formData.profissional.nome} onChange={(e) => handleChange("nome", e.target.value)} />
                    </Input>
                </FormControl>

                {/* CPF */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">CPF</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="123.456.789-10" maxLength={14} value={formData.profissional.cpf} onChange={(e) => handleChange("cpf", mascaraCpf(e.target.value))} />
                    </Input>
                </FormControl>
                
                {/* Registro */}
                <FormControl>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Registro</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Ex: CRP 12345/SP" value={formData.profissional.registro} onChange={(e) => handleChange("registro", e.target.value)} />
                    </Input>
                </FormControl>

                {/* Area */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium text-black">Área de Atuação</FormControlLabelText>
                    </FormControlLabel>
                    <Select className="text-gray-700" onValueChange={(valor) => handleChange("area", valor)}>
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
                {/*
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Area</FormControlLabelText>
                    </FormControlLabel>
                    <Input variant="outline" size="md">
                    <InputField placeholder="Ex: Psicologia" value={formData.profissional.area} onChange={(e) => handleChange("area", e.target.value)} />
                    </Input>
                </FormControl>
                */}
                {/* Sexo */}
                <FormControl isRequired>
                    <FormControlLabel mb="$1">
                    <FormControlLabelText className="text-sm font-medium">Sexo</FormControlLabelText>
                    </FormControlLabel>
                    <Select className="text-gray-800"  onValueChange={(valor) => handleChange("sexo", valor)}>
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

                {/* Senha */}
                <FormControl>
                    <FormControlLabel mb="$1">
                        <FormControlLabelText className="text-sm font-medium">Senha</FormControlLabelText>
                    </FormControlLabel>
                    <Input  variant="outline" size="md">
                    <InputField placeholder="senha de 8 digitos" value={formData.profissional.senha} onChange={(e) => handleChange("senha", e.target.value)} />
                    </Input>
                </FormControl>
                
            {/*</Box>*/}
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