import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) return navigate("/login");
    await addToCart(product._id, quantity);
    setMessage("Added to cart!");
    setTimeout(() => setMessage(""), 2000);
  };

  if (!product) return <p className="text-center py-12">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 grid sm:grid-cols-2 gap-8">
      <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="object-cover w-full h-full rounded-lg" />
        ) : (
          <span className="text-slate-400">No image</span>
        )}
      </div>
      <div>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-slate-500 uppercase text-xs tracking-wide mt-1">
          {product.category}
        </p>
        <p className="text-2xl font-semibold mt-4">${product.price.toFixed(2)}</p>
        <p className="text-slate-600 mt-4">{product.description}</p>
        <p className={`mt-4 text-sm ${product.stock > 0 ? "text-emerald-600" : "text-red-500"}`}>
          {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
        </p>

        {product.stock > 0 && (
          <div className="flex items-center gap-3 mt-6">
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="border rounded px-3 py-2 w-20"
            />
            <button
              onClick={handleAddToCart}
              className="bg-slate-900 text-white px-6 py-2 rounded hover:bg-slate-800"
            >
              Add to Cart
            </button>
            {message && <span className="text-emerald-600 text-sm">{message}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
