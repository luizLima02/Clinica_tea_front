import { Box } from "../ui/box";
import { Text } from "../ui/text";
import { useState, useEffect } from "react";

export default function Header() {
    const [usuario, setUsuario] = useState(null);
    const [user_nome, setUserNome] = useState(null);
    const [user_sobrenome, setUserSobNome] = useState(null);
    const [avatarUrl, setAvatar] = useState(null);

    useEffect(() => { 
        try{
            const user = JSON.parse(localStorage.getItem('@Clinica:user'));
            const nome = user.nome.split(" ")[0];
            const sobrenome = user.nome.split(" ")[1] != undefined ? user.nome.split(" ")[1] : '';
            const avatar = `https://ui-avatars.com/api/?name=${nome}+${sobrenome}&background=FBBF24&color=fff`;
            //console.log(user);
            setUsuario(user);
            setUserNome(nome);
            setUserSobNome(sobrenome);
            setAvatar(avatar);
        }catch(erro){}
    },
     []);
    //const usuario = usuarioLogadoMock;
    
    return (
        <Box className="w-full flex-row justify-between items-center bg-amber-200 px-6 py-4 border-b border-amber-300">
            {/* Lado esquerdo: icone */}
            <Box className="flex-row items-center gap-3 bg-white px-3 py-1.5 border border-gray-400 rounded-md">
                {/*Icone*/}
                <Box className="w-10 h-10 bg-white rounded-full border border-gray-400"/>
                {/*Nome*/}
                <Text className="text-2xl text-gray-700 font-normal"> Ipsum </Text>
            </Box>
            {/* Lado direito: User info */}
            <Box className="flex-row items-center gap-6">
                {/* User Menu */}
                <Box className="flex-row items-center gap-3 bg-white px-3 py-1.5 border border-gray-400 rounded-md">
                    {/* Avatar */}
                    <img 
                        src={avatarUrl}
                        alt={`Avatar de ${user_nome}`}
                        className="w-8 h-8 rounded-sm"
                    />
                    {/* Nome Usuario */}
                    <Box className="flex-col">
                        <Text className="text-sm font-medium text-gray-800 leading-tight">{user_nome}</Text>
                        <Text className="text-sx text-gray-500 leading-tight">{user_sobrenome}</Text>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}