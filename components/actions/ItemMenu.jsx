import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";

export default function ItemMenu({ titulo, onClick }) {
  return (
    <Box 
      onClick={onClick}
      // Fundo branco-gelo, borda cinza, texto centralizado. 
      // Adicionei um hover que faz o botão ficar branco e crescer levemente.
      className="w-full bg-gray-50 border border-gray-400 rounded-md py-2 px-2 mb-4 items-center justify-center cursor-pointer hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-sm"
    >
      <Text className="text-gray-800 font-medium text-center">
        {titulo}
      </Text>
    </Box>
  );
}