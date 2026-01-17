export interface Invoice {
  date: string;
  customerName: string;
  customerAddress: string;
  customerCity: string;
  deliveryFee: number;
  discount: number;
  status: string;
  subtotal: number;
  country: string;
  total: number;
  invoiceItemList: InvoiceItem[];
}

export interface InvoiceItem {
  id: number;
  title: string;
  quantity: number;
  rate: number;
  description?: string;
}
