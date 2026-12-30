import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="produto-mais-vendido",categoria="vendas",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:vendas:produto-mais-vendido",[]);h.push(registro);salvar("kloja:vendas:produto-mais-vendido",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"produto mais vendido: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:vendas:produto-mais-vendido",[])}
