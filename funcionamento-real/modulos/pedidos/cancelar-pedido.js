import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="cancelar-pedido",categoria="pedidos",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:pedidos:cancelar-pedido",[]);h.push(registro);salvar("kloja:pedidos:cancelar-pedido",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"cancelar pedido: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:pedidos:cancelar-pedido",[])}
