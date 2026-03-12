export default function CategoryList({ categories, onSelect }) {
  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition"
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
