import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Cart = () => {
  const { cart, fetchCart, updateQuantity, removeFromCart, cartTotal, loading } =
    useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) fetchCart();
  }, [user, fetchCart]);

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12 text-center">
        <p className="mb-4">Please log in to view your cart.</p>
        <Link to="/login" className="text-emerald-600 underline">
          Go to login
        </Link>
      </div>
    );
  }

  if (loading) return <p className="text-center py-12">Loading cart...</p>;

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12 text-center">
        <p className="mb-4">Your cart is empty.</p>
        <Link to="/" className="text-emerald-600 underline">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-xl font-bold mb-6">Your Cart</h1>
      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div
            key={item.product._id}
            className="flex items-center justify-between border-b pb-4"
          >
            <div>
              <p className="font-medium">{item.product.name}</p>
              <p className="text-sm text-slate-500">
                ${item.product.price.toFixed(2)} each
              </p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={item.product.stock}
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.product._id, Number(e.target.value))
                }
                className="border rounded px-2 py-1 w-16"
              />
              <span className="w-20 text-right font-medium">
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
              <button
                onClick={() => removeFromCart(item.product._id)}
                className="text-red-500 text-sm hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6 text-lg font-semibold">
        <span>Total</span>
        <span>${cartTotal.toFixed(2)}</span>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="mt-6 w-full bg-slate-900 text-white py-3 rounded hover:bg-slate-800"
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Cart;
