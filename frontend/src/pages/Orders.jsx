import { useEffect, useState } from "react";
import api from "../api/axios";

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/orders/my").then(({ data }) => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center py-12">Loading orders...</p>;

  if (orders.length === 0) {
    return <p className="text-center py-12 text-slate-500">No orders yet.</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-xl font-bold mb-6">Your Orders</h1>
      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order._id} className="border rounded-lg p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-500">
                Order #{order._id.slice(-8)} •{" "}
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
              <span
                className={`text-xs px-2 py-1 rounded-full font-medium ${
                  statusColors[order.status]
                }`}
              >
                {order.status}
              </span>
            </div>
            <ul className="text-sm text-slate-600 mb-2">
              {order.items.map((item) => (
                <li key={item.product}>
                  {item.name} × {item.quantity} — $
                  {(item.price * item.quantity).toFixed(2)}
                </li>
              ))}
            </ul>
            <p className="font-semibold">Total: ${order.totalAmount.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
