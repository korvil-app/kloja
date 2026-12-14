// K.L em Go — total = soma(preço x quantidade) + frete
package main

import "fmt"

func totalPedido(a, b float64) float64 { return a + b }
func main() { fmt.Println("K.L:", totalPedido(2, 3)) }
