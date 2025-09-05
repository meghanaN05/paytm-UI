import { useLocation, Link } from "react-router-dom";

export default function Success() {
  const location = useLocation();
  const { message, amount, ref, date } = location.state || {};

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
      <h2 className="text-3xl font-bold text-green-600 mb-4">Payment Successful 🎉</h2>
      {message && <p className="text-lg text-gray-700 mb-2">{message}</p>}
      {amount && <p className="text-gray-600">Amount: ₹{amount}</p>}
      {ref && <p className="text-gray-600">Transaction ID: {ref}</p>}
      {date && <p className="text-gray-500 text-sm">{date}</p>}

      <div className="mt-6 flex gap-4">
        <Link
          to="/transactions"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          View Transactions
        </Link>
        <Link
          to="/"
          className="bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
