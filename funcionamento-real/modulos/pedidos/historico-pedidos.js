import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="historico-pedidos",categoria="pedidos",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:pedidos:historico-pedidos",[]);h.push(registro);salvar("kloja:pedidos:historico-pedidos",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"historico pedidos: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:pedidos:historico-pedidos",[])}
