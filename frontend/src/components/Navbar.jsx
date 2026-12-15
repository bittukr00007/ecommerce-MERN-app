import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const itemCount = cart?.reduce((sum, i) => sum + i.quantity, 0) || 0;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold tracking-tight">
        ShopMERN
      </Link>
      <div className="flex items-center gap-6 text-sm">
        <Link to="/" className="hover:text-slate-300">
          Products
        </Link>
        <Link to="/cart" className="hover:text-slate-300 relative">
          Cart
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-emerald-500 text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </Link>
        {user ? (
          <>
            <Link to="/orders" className="hover:text-slate-300">
              Orders
            </Link>
            {user.role === "admin" && (
              <>
                <Link
                  to="/admin/products"
                  className="text-amber-400 hover:text-amber-300"
                >
                  Manage Products
                </Link>

                <Link
                  to="/admin/orders"
                  className="text-amber-400 hover:text-amber-300"
                >
                  Manage Orders
                </Link>
              </>
            )}
            <span className="text-slate-400">Hi, {user.name}</span>
            <button
              onClick={handleLogout}
              className="bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-slate-300">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
