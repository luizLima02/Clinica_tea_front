import { Box } from "../ui/box";
import { Text } from "../ui/text";
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableData 
} from "../ui/table";

export default function PainelPrincipal({ tipoUsuario, consultaSelecionada, setConsultaSelecionada, consultasHoje }){
    
    const dia_semana = () => {
      const diasDaSemana = [
          "Domingo", "Segunda-feira", "Terca-feira", "Quarta-feira", 
          "Quinta-feira", "Sexta-feira", "Sabado"
      ];
      const hojeIndex = new Date().getDay();
      return diasDaSemana[hojeIndex];
    }
    
    const diaDeHoje = dia_semana();

    return (
      // Fundo azul-acinzentado do wireframe
    <Box className="flex-1 bg-slate-400 p-6">
      
      {/* Container Branco */}
      <Box className="flex-1 bg-white border border-gray-500 rounded-xl shadow-md">
        
        {/* Título */}
        <Box className="bg-gray-100 py-3 border-b border-gray-500">
          <Text className="text-center text-xl font-bold text-black">
            {tipoUsuario === "funcionario" ? `Registros - ${diaDeHoje}` : `Atendimentos - ${diaDeHoje}` }
          </Text>
        </Box>

        {/* Tabela do Gluestack */}
        <Box className="w-full mx-auto border border-gray-200 rounded-xl overflow-y-auto bg-white shadow-sm">
          {tipoUsuario === "funcionario" && (
            <Table className="w-full">
              <TableHeader className="bg-white-50">
                {/* O Gluestack já traz formatação base, mas adicionamos as bordas do seu desenho */}
                <TableRow className="bg-white-400">
                  <TableHead className="text-black font-semibold">Criança</TableHead>
                  <TableHead className="text-black font-semibold">Responsável</TableHead>
                  <TableHead className="text-black font-semibold">Profissional</TableHead>
                  <TableHead className="text-black font-semibold">Especialidade</TableHead>
                  <TableHead className="text-center text-black font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
            
              <TableBody>
                {consultasHoje.length > 0 ? (
                  consultasHoje.map((consulta) => {
                      const isSelected = consultaSelecionada?.id === consulta.id;

                      return(
                      <TableRow key={consulta.id} 
                      onClick={() => setConsultaSelecionada(isSelected ? null : consulta)}
                      className={`border-b border-gray-300 transition-colors duration-200 cursor-pointer ${
                          isSelected ? "bg-amber-100" : "hover:bg-slate-300"
                      }`}>
                          <TableData className="text-gray-800">
                          {consulta.crianca.nome}
                          </TableData>
                          
                          <TableData className=" text-gray-800">
                          {consulta.responsavel?.nome || "Sem registro"}
                          </TableData>
                          
                          <TableData className=" text-gray-800">
                          {consulta.profissional.nome}
                          </TableData>

                          <TableData className="text-gray-800">
                          {consulta.profissional.area}
                          </TableData>
                          
                          <TableData className="text-center">
                          <Box className="bg-amber-100 px-3 py-1 rounded-full self-center inline-block border border-amber-300">
                              <Text className="text-xs font-medium text-amber-800">
                              {consulta.statusFrequencia}
                              </Text>
                          </Box>
                          </TableData>

                      </TableRow>
                      );
                  })
                ) : (
                  <TableRow>
                    <TableData colSpan={4} className="py-8 text-center text-gray-500 text-lg">
                      Nenhum registro encontrado para {diaDeHoje}.
                    </TableData>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        )}

        {tipoUsuario === "profissional" && (
            <Table className="w-full">
              <TableHeader className="bg-white-50">
                <TableRow className="bg-white-400">
                  <TableHead className="text-center text-black font-semibold">Criança</TableHead>
                  <TableHead className="text-center text-black font-semibold">Responsável</TableHead>
                  <TableHead className="text-center text-black font-semibold">Suporte</TableHead>
                  <TableHead className="text-center text-black font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
            
              <TableBody>
                {consultasHoje.length > 0 ? (
                  consultasHoje.map((consulta) => {
                      const isSelected = consultaSelecionada?.id === consulta.id;
                      return(
                        <TableRow key={consulta.id} 
                        onClick={() => setConsultaSelecionada(isSelected ? null : consulta)}
                        className={`border-b border-gray-300 transition-colors duration-200 cursor-pointer ${
                            isSelected ? "bg-amber-100" : "hover:bg-slate-300"
                        }`}>
                            <TableData className="text-center text-gray-800">
                            {consulta.crianca.nome}
                            </TableData>
                            
                            <TableData className="text-center text-gray-800">
                            {consulta.responsavel?.nome || "Sem registro"}
                            </TableData>
                            
                            <TableData className="text-center text-gray-800">
                            {consulta.crianca.nivel}
                            </TableData>
                            
                            <TableData className="text-center">
                            <Box className="bg-amber-100 px-3 py-1 rounded-full self-center inline-block border border-amber-300">
                                <Text className="text-xs font-medium text-amber-800">
                                {consulta.statusFrequencia}
                                </Text>
                            </Box>
                            </TableData>
                        </TableRow>
                      );
                  })
                ) : (
                  <TableRow>
                    <TableData colSpan={4} className="py-8 text-center text-gray-500 text-lg">
                      Nenhum registro encontrado para {diaDeHoje}.
                    </TableData>
                  </TableRow>
                )}
              </TableBody>
            </Table>
        )}
        </Box>
      </Box>
    </Box>
  );

}