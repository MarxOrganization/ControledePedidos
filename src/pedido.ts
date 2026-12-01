/*Criar a interface/type Pedido ( id , cliente , valor e
status com Union Type "pendente" | "pago" |
"cancelado" ) e um array inicial tipado ( Pedido[] ) com
dados de exemplo. Deve ser a primeira branch aprovada e
integrada na main .*/

export interface Pedido {
  id: number;
  cliente: string;
  valor: number;
  status: "pendente" | "pago" | "cancelado";
}

const pedidos: Pedido[] = [
  { id: 1, cliente: "João", valor: 100, status: "pendente" },
  { id: 2, cliente: "Maria", valor: 200, status: "pago" },
  { id: 3, cliente: "Pedro", valor: 150, status: "cancelado" },
];