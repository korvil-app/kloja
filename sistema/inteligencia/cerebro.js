// Cérebro do K.L — foco: loja: produtos, pedidos e vendas
const FOCO = "loja: produtos, pedidos e vendas";
const COMANDOS = ["ver produtos", "fechar pedido", "rastrear entrega"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
