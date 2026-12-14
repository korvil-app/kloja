#!/usr/bin/env bash
# K.L em Bash — total = soma(preço x quantidade) + frete
totalpedido() { echo $(( $1 + $2 )); }
echo "K.L: $(totalpedido 2 3)"
