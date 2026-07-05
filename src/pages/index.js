import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import FormularioLogin from "@/components/forms/FormularioLogin";

export default function TelaLogin() {
  return (
    <Box className="flex items-center justify-center min-h-screen bg-background-50 w-full">
        <FormularioLogin/>
    </Box>
  );
}