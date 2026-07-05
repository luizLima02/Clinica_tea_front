import { useRouter } from "next/router";
import { useState } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";
import {
  FormControl,
} from '@/components/ui/form-control';
import { VStack } from '@/components/ui/vstack';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { EyeIcon, EyeOffIcon } from '@/components/ui/icon';
import { logarServico } from "../../services/loginServices";

export default function FormularioLogin() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const handleState = () => {
      setShowPassword((showState) => {
      return !showState;
      });
  };

  const [cpf,   setCpf] = useState("");
  const [senha, setSenha] = useState("");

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

  const submitLogin = async (user, pass) => {
      try{
          const resposta = await logarServico(user, pass);
          if(resposta.data.area === "secretaria"){
              router.push("/funcionario/tela-funcionario");
          }else{
              router.push("/profissional/tela-profissional");
          }
      }catch(erro){
          alert("Erro no login!");
      }
  }

  return (
    /*Container*/
    <Box className="w-full max-w-4xl mx-auto bg-gray-5 p-8 shadow-lg rounded-lg flex-col flex-none">
        <VStack className="border-b border-gray-300 pb-4 mb-8 w-full">
            <Text className="text-2xl font-bold text-gray-800">
                Login
            </Text>
        </VStack>
        <FormControl>
          <Box className="w-full flex flex-col md:flex-col gap-10 mb-8">
          <VStack space="xs">
            <Text className="text-typography-500">CPF</Text>
            <Input>
              <InputField maxLength={14} value={cpf} onChange={(e) => setCpf(mascaraCpf(e.target.value))} />
            </Input>
          </VStack>
          <VStack space="xs">
            <Text className="text-typography-500">Senha</Text>
            <Input textAlign="center">
              <InputField value={senha} onChange={(e) => setSenha(e.target.value)} type={showPassword ? 'text' : 'password'} />
              <InputSlot className="pr-3" onPress={handleState}>
                <InputIcon as={showPassword ? EyeIcon : EyeOffIcon} />
              </InputSlot>
            </Input>
          </VStack>
          </Box>
        </FormControl>
        <Box className="w-full justify-end gap-4 mt-6 pt-6 border-t border-gray-200">
            <Button variant="solid" action="primary" onPress={() => {submitLogin(cpf, senha)}}>
                <ButtonText>Entrar</ButtonText>
            </Button>
        </Box>
    </Box>
  );
}