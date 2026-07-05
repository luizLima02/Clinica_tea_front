import { useRouter } from "next/router";
import { useState } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Input, InputField } from "@/components/ui/input";
import { Button, ButtonText } from "@/components/ui/button";
import {
  Select, SelectTrigger, SelectInput, SelectIcon, SelectPortal,
  SelectBackdrop, SelectContent, SelectDragIndicatorWrapper,
  SelectDragIndicator, SelectItem,
} from "@/components/ui/select";
import {
  FormControl,
  FormControlLabel,
  FormControlError,
  FormControlErrorText,
  FormControlErrorIcon,
  FormControlHelper,
  FormControlHelperText,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { VStack } from '@/components/ui/vstack';



import Form_psicologia from "./forms_areas/Form_psicologia";


export default function FormularioAtendimento({area, consultaSelecionada, cancelarConsulta, registarEvolucao}) {
   if(area === "psicologia"){
    return (
        <Form_psicologia
            consultaSelecionada={consultaSelecionada}
            cancelarConsulta={cancelarConsulta}
            registarEvolucao={registarEvolucao}
        />
        );
    }
}