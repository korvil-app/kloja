#!/usr/bin/env python3
"""K.L cliente cadastro-cliente: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K.L","categoria":"cliente","funcao":"cadastro-cliente","resultado":"cadastro-cliente: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
