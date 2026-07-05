import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";

export default function ActionChild({ titulo, onClick, disabled }) {
  return (
    <Box 
      onClick={disabled ? undefined : onClick}
      className={`w-full border border-gray-400 rounded-md py-2 px-2 mb-4 flex items-center justify-center transition-all shadow-sm ${
        disabled 
          ? "bg-gray-300 opacity-60 cursor-not-allowed" // Estilo desativado
          : "bg-gray-50 cursor-pointer hover:bg-white hover:scale-105 active:scale-95" // Estilo ativo
      }`}
    >
      <Text className={`${disabled ? "text-gray-500" : "text-gray-800"} font-medium text-center`}>
        {titulo}
      </Text>
    </Box>
  );
}