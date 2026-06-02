export interface Payment {
  id: number;
  orderId: number;
  paymentMethod: string;
  paymentStatus: string;

  order: {
    totalPrice: number;

    user: {
      name: string;
      email: string;
    };

    menu: {
      name: string;
    };
  };
}
