import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  async function load() {
    const res = await api.get('/orders');
    setOrders(res.data.data);
  }

  async function updateStatus(id, status) {
    await api.patch(`/orders/${id}/status`, { status });
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Заказы
      </h1>

      <div className="flex flex-col gap-6">
        {orders.map((o) => (
          <div
            key={o.id}
            className="card border border-gray-200"
          >
            <p className="text-xl font-bold text-gray-900">
              Заказ №{o.id}
            </p>

            <p className="text-gray-700">
              Пользователь: {o.user.email}
            </p>

            <p className="text-gray-700">
              Статус: {o.status}
            </p>

            <p className="text-gray-900 font-semibold">
              Сумма: {o.total} ₽
            </p>

            <div className="flex gap-3 mt-4 flex-wrap">
              {['PENDING','PAID','SHIPPED','COMPLETED','CANCELED'].map(s => (
                <button
                  key={s}
                  className="btn bg-gray-200 hover:bg-gray-300 text-gray-800"
                  onClick={() => updateStatus(o.id, s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
