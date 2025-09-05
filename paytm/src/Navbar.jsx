import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="bg-blue-600 text-white flex justify-between items-center px-6 py-3 shadow-md">
      <h1 className="text-2xl font-bold">Paytm Clone</h1>

      <div className="flex space-x-6">
        <Link to="/" className="hover:underline font-medium">Home</Link>
        <Link to="/wallet" className="hover:underline font-medium">Wallet</Link>
        <Link to="/recharge" className="hover:underline font-medium">Recharge</Link>
        <Link to="/transactions" className="hover:underline font-medium">Transactions</Link>
      </div>

      <button
        onClick={handleLogout}
        className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800"
      >
        Logout
      </button>
    </div>
  );
}
