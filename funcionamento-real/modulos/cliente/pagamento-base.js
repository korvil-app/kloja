import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="pagamento-base",categoria="cliente",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:cliente:pagamento-base",[]);h.push(registro);salvar("kloja:cliente:pagamento-base",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"pagamento base: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:cliente:pagamento-base",[])}
