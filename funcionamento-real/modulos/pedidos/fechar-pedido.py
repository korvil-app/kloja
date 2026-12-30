#!/usr/bin/env python3
"""K.L pedidos fechar-pedido: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K.L","categoria":"pedidos","funcao":"fechar-pedido","resultado":"fechar-pedido: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
