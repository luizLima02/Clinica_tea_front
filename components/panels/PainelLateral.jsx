import { useRouter } from "next/router";
import { Box } from "@/components/ui/box";
import ItemMenu from "@/components/actions/ItemMenu";
import ActionChild from "@/components/actions/ActionChild";
import { useState } from "react";
import { VStack } from "@/components/ui/vstack";
import { Button, ButtonText } from "@/components/ui/button";

export default function PainelLateral({tipoUsuario, consultaSelecionada, registrarFalta, alterarPresenca, setOpenHistory, obterHistorico, iniciar_atendimento, alterarNivelPaciente}) {
    const [opcoesRegistro, setOpenRegistro] = useState(false);
    const router = useRouter();
    const hasSelection = consultaSelecionada !== null;

    const handleLogout = () => {
        localStorage.removeItem('@Clinica:token');
        
        localStorage.removeItem('@Clinica:user');

        localStorage.clear();

        // 3. Expulsa o usuário de volta para a tela de Login
        router.push('/');
    };

    if(tipoUsuario === "funcionario"){
        return (
            <Box className="w-56 bg-[#df8d8d] p-4 flex-col justify-between border-r border-gray-400 shadow-lg z-10">
            <Box className="w-full mt-2">
                {/* ACTION CHILD: Só funcionam se alguém foi clicado na tabela */}
                <ActionChild 
                titulo="Histórico" 
                disabled={!hasSelection}
                onClick={() => {setOpenHistory(true)}}
                />
                <ActionChild 
                titulo="Atualizar Status: " 
                disabled={!hasSelection}
                onClick={() => {opcoesRegistro ? setOpenRegistro(false) : setOpenRegistro(true)} }
                />
                {opcoesRegistro ? 
                    <VStack>
                        <ActionChild titulo="Presente" disabled={!hasSelection} onClick={() => {alterarPresenca(consultaSelecionada.id, "Presente"); setOpenRegistro(false);}}/>
                        <ActionChild titulo="Justificada" disabled={!hasSelection} onClick={() => {alterarPresenca(consultaSelecionada.id, "Justificada"); setOpenRegistro(false);}}/>
                        <ActionChild titulo="Falta" disabled={!hasSelection} onClick={() => {registrarFalta(consultaSelecionada.id); setOpenRegistro(false);}}/>
                    </VStack>
                    :
                    " "
                }
                <Box className="h-px bg-white/40 w-full my-4" /> {/* Linha divisória opcional */}

                {/* ITEM MENU: Navegação livre, sempre ativos */}
                <ItemMenu titulo="Cadastrar Criança" 
                onClick={() => router.push("/cadastrar-crianca")}
                />
                <ItemMenu titulo="Cadastrar Profissional" 
                onClick={() => router.push("/cadastrar-profissional")}
                />
                
                <ItemMenu titulo="Alocar Vaga" 
                onClick={() => router.push("/alocar-vaga")}
                />
                <ItemMenu titulo="Editar Registro"/>
                <ItemMenu titulo="Calendário" />
            </Box>

                {/* Botão Sair */}
                <Button 
                    className="flex-row items-center justify-center bg-white border border-gray-400 rounded-md py-2 px-4 cursor-pointer hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all self-start shadow-sm"
                    onPress={() => handleLogout()}
                >
                    <ButtonText className="text-gray-800 font-medium">⊗ sair</ButtonText>
                </Button>

            </Box>
        );
    }
    if(tipoUsuario === "profissional"){
        return (
            <Box className="w-56 bg-[#df8d8d] p-4 flex-col justify-between border-r border-gray-400 shadow-lg z-10">
            <Box className="w-full mt-2">
                {/* ACTION CHILD: Só funcionam se alguém foi clicado na tabela */}
                <ActionChild
                titulo="Iniciar Atendimento" 
                disabled={!hasSelection}
                onClick={() => {iniciar_atendimento(consultaSelecionada)}}
                />
                <ActionChild 
                titulo="Atualizar Suporte: " 
                disabled={!hasSelection}
                onClick={() => {opcoesRegistro ? setOpenRegistro(false) : setOpenRegistro(true)} }
                />
                {opcoesRegistro ? 
                    <VStack>
                        <ActionChild titulo="Nivel 1" disabled={!hasSelection} onClick={() => {alterarNivelPaciente(consultaSelecionada, 1);setOpenRegistro(false);}}/>
                        <ActionChild titulo="Nivel 2" disabled={!hasSelection} onClick={() => {alterarNivelPaciente(consultaSelecionada, 2);setOpenRegistro(false);}}/>
                        <ActionChild titulo="Nivel 3" disabled={!hasSelection} onClick={() => {alterarNivelPaciente(consultaSelecionada, 3);setOpenRegistro(false);}}/>
                    </VStack>
                    :
                    " "
                }
                <ActionChild 
                titulo="Histórico" 
                disabled={!hasSelection}
                onClick={() => {obterHistorico(consultaSelecionada)}}
                />
                
                <Box className="h-px bg-white/40 w-full my-4" /> {/* Linha divisória opcional */}

                {/* ITEM MENU: Navegação livre, sempre ativos */}
                <ItemMenu titulo="Atendimentos" 
                onClick={() => {}}
                />
                
                <ItemMenu titulo="Gerar Relatorio" 
                onClick={() => {}}
                />
                <ItemMenu titulo="Gerar Guia" 
                onClick={() => {}}
                />
            </Box>

            {/* Botão Sair */}
            <Button 
                className="flex-row items-center justify-center bg-white border border-gray-400 rounded-md py-2 px-4 cursor-pointer hover:bg-gray-100 hover:scale-105 active:scale-95 transition-all self-start shadow-sm"
                onPress={() => handleLogout()}
            >
                <ButtonText className="text-gray-800 font-medium">⊗ sair</ButtonText>
            </Button>

            </Box>
        );
    }
}