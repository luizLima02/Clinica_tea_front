import Hist_psicologia from "./forms_areas/Hist_psicologia";

export default function FormularioHistorico({area, historico, setTela, crianca}) {
   if(area === "psicologia"){
    return (
        <Hist_psicologia
            historico={historico}
            setTela={setTela}
            crianca={crianca}
        />
        );
    }
}