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

export interface AdminSideOrder {
  orderId: number;
  customerName: string;
  customerEmail: string;
  date: string;
  status: "COMPLETED" | "REJECTED" | "DELIVERED" | "CANCELLED";
  totalItems: number;
  totalAmount: number;
  orderItems: AdminOrderItem[];
}

export interface AdminOrderItem {
  itemId: number;
  productName: string;
  quantity: number;
  price: number;
  description: string;
}
