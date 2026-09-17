import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cartTotal, fetchCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const { data } = await api.post("/orders", { shippingAddress: form });
      await fetchCart();
      navigate(`/orders`, { state: { placedOrderId: data._id } });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-6 py-8">
      <h1 className="text-xl font-bold mb-6">Checkout</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {["street", "city", "state", "zip", "country"].map((field) => (
          <input
            key={field}
            name={field}
            placeholder={field[0].toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2"
          />
        ))}

        <div className="flex justify-between font-semibold text-lg mt-2">
          <span>Total</span>
          <span>${cartTotal.toFixed(2)}</span>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="bg-emerald-600 text-white py-3 rounded hover:bg-emerald-500 disabled:opacity-50"
        >
          {submitting ? "Placing order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;
