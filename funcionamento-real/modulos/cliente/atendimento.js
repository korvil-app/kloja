import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="atendimento",categoria="cliente",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:cliente:atendimento",[]);h.push(registro);salvar("kloja:cliente:atendimento",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"atendimento: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:cliente:atendimento",[])}
