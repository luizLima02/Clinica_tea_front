import { Box } from "@/components/ui/box";
import Header from "../../components/panels/Header";
import FormularioProfissional from "../../components/forms/FormularioProfissional";

export default function CadastrarProfissional(){
   return (
        <Box className="flex-1 h-screen bg-background-50 flex-col overflow-hidden">
            <Header/>
            <Box className="flex-1 p-8 overflow-y-auto">
                <FormularioProfissional/>
            </Box>
        </Box>
    );
}