/* K.L em C — total = soma(preço x quantidade) + frete */
#include <stdio.h>
double totalPedido(double a, double b) { return a + b; }
int main(void) { printf("K.L: %.0f\n", totalPedido(2, 3)); return 0; }
