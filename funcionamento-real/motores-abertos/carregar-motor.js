// K-ONECTOR:motor:kl — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K.L", "key": "kl", "motor": "Medusa", "licenca": "MIT", "fonte": "medusajs/medusa", "uso": "loja/vendas", "repo_dona": "kloja", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
