import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="backup-loja",categoria="vendas",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:vendas:backup-loja",[]);h.push(registro);salvar("kloja:vendas:backup-loja",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"backup loja: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:vendas:backup-loja",[])}
