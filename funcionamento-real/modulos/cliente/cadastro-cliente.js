import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="cadastro-cliente",categoria="cliente",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:cliente:cadastro-cliente",[]);h.push(registro);salvar("kloja:cliente:cadastro-cliente",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"cadastro cliente: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:cliente:cadastro-cliente",[])}
