import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Bills() {
  const [billType, setBillType] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = "TXN" + Math.floor(Math.random() * 1000000000);

    const newTransaction = {
      message: `Bill payment of ₹${amount} for ${billType} successful.`,
      amount,
      ref,
      date: new Date().toLocaleString(),
    };

    const existing = JSON.parse(localStorage.getItem("transactions")) || [];
    existing.push(newTransaction);
    localStorage.setItem("transactions", JSON.stringify(existing));

    navigate("/success", { state: newTransaction });
  };

  return (
    <div className="max-w-lg mx-auto p-6 mt-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Pay Bills</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={billType}
          onChange={(e) => setBillType(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Select Bill Type</option>
          <option>Electricity</option>
          <option>Water</option>
          <option>Gas</option>
          <option>Broadband</option>
        </select>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Pay Bill
        </button>
      </form>
    </div>
  );
}
