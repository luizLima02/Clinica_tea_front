import { Box } from "@/components/ui/box";
import Header from "../../components/panels/Header";
import FormularioVagas from "../../components/forms/FormularioVagas";

export default function AlocarVaga(){
   return (
        <Box className="flex-1 h-screen bg-background-50 flex-col overflow-hidden">
            <Header/>
            <Box className="flex-1 p-8 overflow-y-auto">
                <FormularioVagas/>
            </Box>
        </Box>
    );
}