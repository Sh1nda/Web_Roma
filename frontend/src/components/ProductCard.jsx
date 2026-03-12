import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card border border-gray-200 rounded-lg p-4">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-48 w-full object-cover rounded-md"
      />

      <h3 className="text-lg font-semibold mt-3 text-gray-900">
        {product.name}
      </h3>

      <p className="text-xl font-bold text-gray-900 mt-1">
        {product.price} ₽
      </p>

      <Link
        to={`/products/${product.id}`}
        className="mt-3 inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Подробнее
      </Link>
    </div>
  );
}
