export interface Order {
  id: number;
  userId: number;
  menuId: number;
  quantity: number;
  totalPrice: number;
  createdAt: string;

  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };

  menu: {
    id: number;
    name: string;
    price: number;
    stock: number;
    categoryId: number;
  };
}