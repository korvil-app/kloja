// Executor do K.L: transforma comando em ação no foco (loja: produtos, pedidos e vendas)
const TAREFAS = ["ver produtos", "fechar pedido", "rastrear entrega"];
async function executar(comando, dados = {}){
  if (!TAREFAS.includes(comando)) return {ok:false, motivo:'comando fora do foco; chamar a IA dona'};
  return {ok:true, comando, dados, quando:new Date().toISOString()};
}
if (typeof module !== 'undefined') module.exports = {executar, TAREFAS};
