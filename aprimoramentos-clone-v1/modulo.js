
(function(root){'use strict';const r2=n=>Math.round(n*100)/100;
const CATALOGO=[{id:'camiseta-korvil',nome:'Camiseta KORVIL',preco:79.9},{id:'caneca-korvil',nome:'Caneca KORVIL',preco:39.9},{id:'adesivo-raio',nome:'Adesivo Raio',preco:9.9}];
const CUPONS={KORVIL10:10,PRIMEIRA15:15};
function criarCarrinho(){return{itens:[],cupom:null};}
function adicionar(carrinho,produtoId,qtd,catalogo){const cat=catalogo||CATALOGO;const p=cat.find(x=>x.id===produtoId);if(!p)throw new Error('produto nao encontrado');const c={itens:(carrinho.itens||[]).map(x=>({...x})),cupom:carrinho.cupom||null};const ex=c.itens.find(x=>x.id===produtoId);if(ex)ex.qtd+=Number(qtd)||1;else c.itens.push({id:p.id,nome:p.nome,preco:p.preco,qtd:Number(qtd)||1});return c;}
function aplicarCupom(carrinho,codigo){if(!(codigo in CUPONS))throw new Error('cupom invalido');return{itens:carrinho.itens.slice(),cupom:codigo};}
function totalComFrete(carrinho,opcoes){opcoes=opcoes||{};const subtotal=(carrinho.itens||[]).reduce((a,x)=>a+x.preco*x.qtd,0);const desconto=carrinho.cupom?subtotal*(CUPONS[carrinho.cupom]||0)/100:0;const frete=subtotal===0?0:(subtotal-desconto>=(opcoes.freteGratisAcima||199)?0:(opcoes.frete!=null?Number(opcoes.frete):19.9));return{subtotal:r2(subtotal),desconto:r2(desconto),frete:r2(frete),total:r2(subtotal-desconto+frete),evento:'korvil:kloja-total'};}
function gerarPedido(carrinho,cliente){const t=totalComFrete(carrinho);return{id:'pedido-local-'+Date.now(),cliente:cliente||{},itens:carrinho.itens,cupom:carrinho.cupom,...t,status:'aguardando pagamento',linkPagamento:'',aviso:'Campo linkPagamento pronto para conectar provedor real. Nenhuma cobranca foi feita aqui.',evento:'korvil:kloja-pedido'};}
const api={CATALOGO,CUPONS,criarCarrinho,adicionar,aplicarCupom,totalComFrete,gerarPedido};root.KorvilKloja=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;})(typeof window!=='undefined'?window:globalThis);
