// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function Invest() {
// //   const [plan, setPlan] = useState("");
// //   const [amount, setAmount] = useState("");
// //   const navigate = useNavigate();

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     const ref = "TXN" + Math.floor(Math.random() * 1000000000);

// //     const newTransaction = {
// //       message: `Investment of ₹${amount} in ${plan} successful.`,
// //       amount,
// //       ref,
// //       date: new Date().toLocaleString(),
// //     };

// //     const existing = JSON.parse(localStorage.getItem("transactions")) || [];
// //     existing.push(newTransaction);
// //     localStorage.setItem("transactions", JSON.stringify(existing));

// //     navigate("/success", { state: newTransaction });
// //   };

// //   return (
// //     <div className="max-w-lg mx-auto p-6 mt-6 bg-white rounded-2xl shadow">
// //       <h2 className="text-2xl font-bold mb-4 text-center">Invest</h2>
// //       <form onSubmit={handleSubmit} className="space-y-4">
// //         <select
// //           value={plan}
// //           onChange={(e) => setPlan(e.target.value)}
// //           className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //           required
// //         >
// //           <option value="">Select Investment Plan</option>
// //           <option>Mutual Fund</option>
// //           <option>Gold</option>
// //           <option>Stocks</option>
// //           <option>Fixed Deposit</option>
// //         </select>
// //         <input
// //           type="number"
// //           placeholder="Enter Amount"
// //           value={amount}
// //           onChange={(e) => setAmount(e.target.value)}
// //           className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //           required
// //         />
// //         <button
// //           type="submit"
// //           className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
// //         >
// //           Invest Now
// //         </button>
// //       </form>
// //     </div>
// //   );
// // }
// import { useState } from "react";
// import axios from "axios";

// function Invest() {
//   const [scheme, setScheme] = useState("Mutual Fund");
//   const [amount, setAmount] = useState("");

//   const handleInvestment = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post(
//         "http://localhost:5000/api/transactions",
//         {
//           type: "Invest",
//           details: `Investment in ${scheme}`,
//           amount,
//         },
//         { headers: { Authorization: token } }
//       );
//       alert("Investment successful ✅");
//       setAmount("");
//     } catch (err) {
//       console.error(err);
//       alert("Investment failed ❌");
//     }
//   };

//   return (
//     <div className="page">
//       <h2>Invest</h2>
//       <select value={scheme} onChange={(e) => setScheme(e.target.value)}>
//         <option value="Mutual Fund">Mutual Fund</option>
//         <option value="Stocks">Stocks</option>
//         <option value="Bonds">Bonds</option>
//       </select>
//       <input
//         type="number"
//         placeholder="Enter Amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />
//       <button onClick={handleInvestment}>Proceed to Invest</button>
//     </div>
//   );
// }

// export default Invest;
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Invest() {
  const [plan, setPlan] = useState("");
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/transactions",
        {
          type: "Invest",
          details: `Investment in ${plan}`,
          amount,
        },
        { headers: { Authorization: token } }
      );

      // Navigate with response data if needed
      navigate("/success", { state: response.data });

    } catch (err) {
      console.error(err);
      alert("Investment failed ❌");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 mt-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Invest</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">Select Investment Plan</option>
          <option>Mutual Fund</option>
          <option>Gold</option>
          <option>Stocks</option>
          <option>Fixed Deposit</option>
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
          Invest Now
        </button>
      </form>
    </div>
  );
}

