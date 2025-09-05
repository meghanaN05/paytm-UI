import { useState, useEffect } from "react";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(stored);
  }, []);

  // Clear all transactions
  const clearAll = () => {
    localStorage.removeItem("transactions");
    setTransactions([]);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 mt-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Transaction History</h2>

      {transactions.length === 0 ? (
        <p className="text-center text-gray-600">No transactions yet.</p>
      ) : (
        <>
          <div className="space-y-4">
            {transactions.map((txn, index) => (
              <div
                key={index}
                className="border p-4 rounded-lg shadow-sm bg-gray-50"
              >
                <p className="text-gray-800">{txn.message}</p>
                <p className="mt-1">
                  <span className="font-semibold">Amount:</span> ₹{txn.amount}
                </p>
                <p>
                  <span className="font-semibold">Transaction ID:</span> {txn.ref}
                </p>
                <p className="text-sm text-gray-500 mt-1">{txn.date}</p>
              </div>
            ))}
          </div>

          {/* Clear Button */}
          <div className="text-center mt-6">
            <button
              onClick={clearAll}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700"
            >
              Clear All
            </button>
          </div>
        </>
      )}
    </div>
  );
}
