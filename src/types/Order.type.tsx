export interface Order {
  orderId: number;
  itemCount: number;
  totalAmount: number;
  orderDate: string;
  orderItems: OrderItem[];
  status: "COMPLETED" | "REJECTED" | "DELIVERED" | "CANCELLED";
}

export interface OrderItem {
  title: string;
  rate: number;
  quantity: number;
}
