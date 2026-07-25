export interface Sale {
  id: number;
  customerId: number;
  total: number;
  createdAt: string;
  customer: {
    id: number;
    name: string;
  };
  items: {
    id: number;
    quantity: number;
    price: number;
    product: {
      id: number;
      name: string;
    };
  }[];
}