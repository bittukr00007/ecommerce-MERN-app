import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Link
      to={`/products/${product._id}`}
      className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white flex flex-col"
    >
      <div className="aspect-square bg-slate-100 flex items-center justify-center">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="object-cover w-full h-full"
          />
        ) : (
          <span className="text-slate-400 text-sm">No image</span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-1 flex-1">
        <h3 className="font-medium text-slate-900 line-clamp-1">{product.name}</h3>
        <p className="text-xs text-slate-500 uppercase tracking-wide">
          {product.category}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-semibold text-lg">${product.price.toFixed(2)}</span>
          <span
            className={`text-xs ${
              product.stock > 0 ? "text-emerald-600" : "text-red-500"
            }`}
          >
            {product.stock > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
