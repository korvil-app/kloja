import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="preco-promocao",categoria="catalogo",dona="K.L";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("kloja:catalogo:preco-promocao",[]);h.push(registro);salvar("kloja:catalogo:preco-promocao",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"preco promocao: "+(texto||"pronto"),registro}}
export function historico(){return ler("kloja:catalogo:preco-promocao",[])}
