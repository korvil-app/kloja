// K.L em C# — total = soma(preço x quantidade) + frete
using System;
class Program {
  static double totalPedido(double a, double b) => a + b;
  static void Main() => Console.WriteLine($"K.L: {totalPedido(2, 3)}");
}
