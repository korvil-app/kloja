import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="cupom",categoria="vendas",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:vendas:cupom",[]);h.push(registro);salvar("kloja:vendas:cupom",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"cupom: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:vendas:cupom",[])}
