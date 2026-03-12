import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container flex justify-between items-center">

        {/* Лого */}
        <Link to="/" className="text-2xl font-bold text-blue-700">
          Sneaker Store
        </Link>

        <div className="flex gap-4 items-center text-gray-700">

          {/* Все кнопки теперь синие */}
          <Link
            to="/cart"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Корзина
          </Link>

          <Link
            to="/products"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Каталог
          </Link>

          {user && (
            <>
              {user.role === 'ADMIN' && (
                <Link
                  to="/admin"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Админка
                </Link>
              )}

              <Link
                to="/orders"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Мои заказы
              </Link>
            </>
          )}

          {user ? (
            <>
              <button
                onClick={logout}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Выйти
              </button>
              <span className="font-medium">{user.name}</span>
            </>
          ) : (
            <>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Регистрация
              </Link>

              <Link
                to="/login"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Вход
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}
