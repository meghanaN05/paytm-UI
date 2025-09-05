import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Recharge() {
  const [mobile, setMobile] = useState("");
  const [operator, setOperator] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = "TXN" + Math.floor(Math.random() * 1000000000);

    const newTransaction = {
      message: `Recharge of ₹${amount} for ${mobile} (${operator}) completed.`,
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
      <h2 className="text-2xl font-bold mb-4 text-center">Mobile Recharge</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="tel"
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Select Operator</option>
          <option>Airtel</option>
          <option>Jio</option>
          <option>Vi</option>
          <option>BSNL</option>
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
          Proceed to Pay
        </button>
      </form>
    </div>
  );
}
