#!/usr/bin/env python3
"""K.L pedidos historico-pedidos: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K.L","categoria":"pedidos","funcao":"historico-pedidos","resultado":"historico-pedidos: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
