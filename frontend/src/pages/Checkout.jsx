import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { createOrder } from '../api/orders';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { items, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  async function handleOrder() {
    const payload = items.map((i) => ({
      productId: i.product.id,
      quantity: i.quantity
    }));

    await createOrder(payload);
    clearCart();
    navigate('/orders');
  }

  const total = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  return (
    <div className="container py-10 max-w-xl">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Подтверждение заказа
      </h1>

      {items.length === 0 ? (
        <p className="text-gray-600">Ваша корзина пуста</p>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {items.map((i) => (
              <div
                key={i.product.id}
                className="card flex justify-between items-center border border-gray-200"
              >
                <span className="font-medium text-gray-800">
                  {i.product.name} × {i.quantity}
                </span>
                <span className="font-bold text-gray-900">
                  {i.product.price * i.quantity} ₽
                </span>
              </div>
            ))}
          </div>

          <p className="text-2xl font-bold mt-6 text-gray-900">
            Итого: {total} ₽
          </p>

          <button
            onClick={handleOrder}
            className="btn bg-blue-600 text-white hover:bg-blue-700 w-full mt-6"
          >
            Завершить покупку
          </button>
        </>
      )}
    </div>
  );
}
