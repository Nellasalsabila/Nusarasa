export function getCart() {
  if (typeof window === "undefined") return [];

  return JSON.parse(
    localStorage.getItem("cart") || "[]"
  );
}

export function addToCart(item: any) {
  const cart = getCart();

  const existingItem = cart.find(
    (i: any) => i.menuId === item.menuId
  );

  if (existingItem) {
    existingItem.quantity += item.quantity;
  } else {
    cart.push(item);
  }

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );
}

export function removeFromCart(menuId: number) {
  const cart = getCart().filter(
    (item: any) => item.menuId !== menuId
  );

  localStorage.setItem(
    "cart",
    JSON.stringify(cart)
  );
}

export function clearCart() {
  localStorage.removeItem("cart");
}

export function getCartTotal() {
  const cart = getCart();

  return cart.reduce(
    (sum: number, item: any) =>
      sum + item.price * item.quantity,
    0
  );
}