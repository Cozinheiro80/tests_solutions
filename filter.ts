type OrderStatus = "paid" | "pending" | "cancelled";

interface Order {
  id: string;
  customer: string;
  amount: number;
  status: OrderStatus;
}

const orders: Order[] = [
  { id: "A1", customer: "Société X", amount: 1200, status: "paid" },
  { id: "A4", customer: "Société X", amount: 1800, status: "paid" },
  { id: "A2", customer: "Société Y", amount: 800, status: "pending" },
  { id: "A3", customer: "Société Z", amount: 450, status: "cancelled" },
];

function getTotalPaid(orders: Order[]): number {
  return orders
    .filter((order) => order.status === "paid")
    .reduce((sum, order) => sum + order.amount, 0);
}

function groupOrdersByStatus(orders: Order[]): Record<OrderStatus, Order[]> {
  return orders.reduce<Record<OrderStatus, Order[]>>(
    (groups, order) => {
      groups[order.status].push(order);
      return groups;
    },
    {
      paid: [],
      pending: [],
      cancelled: [],
    },
  );
}

function formatOrder(order: Order): string {
  return `Commande ${order.id} | Client: ${order.customer} | Montant: ${order.amount} € | Statut: ${order.status}`;
}

// console.log(getTotalPaid(orders));
// console.log(groupOrdersByStatus(orders));
console.log(formatOrder(orders[0]));
