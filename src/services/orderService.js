import { generateId } from '../utils/generateId';
import { resolveMockData } from '../utils/mockResponse';

export const getSeedOrders = async () => resolveMockData([]);

export const createOrder = async ({ cartItems, user }) => {
  const subtotal = cartItems.reduce(
    (runningTotal, item) => runningTotal + item.price * item.quantity,
    0
  );
  const shipping = subtotal >= 150 ? 0 : 12;

  return resolveMockData({
    id: generateId('ord'),
    userId: user.id,
    customerName: user.name,
    customerEmail: user.email,
    createdAt: new Date().toISOString(),
    status: 'Processing',
    subtotal,
    shipping,
    total: subtotal + shipping,
    items: cartItems.map((item) => ({
      productId: item.id,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
      category: item.category,
    })),
  });
};
