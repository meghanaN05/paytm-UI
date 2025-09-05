import { Link } from "react-router-dom";
import {
  Wallet,
  Smartphone,
  QrCode,
  Banknote,
  ArrowDownToLine,
  ArrowUpFromLine,
  Users,
  Landmark,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-center py-12">
        <h1 className="text-3xl md:text-5xl font-bold">⚡ Lightning Fast Payments</h1>
        <p className="mt-2 text-lg">Pay using Paytm Wallet or UPI</p>
        <button className="mt-4 bg-white text-blue-600 font-semibold px-6 py-2 rounded-full shadow hover:bg-gray-100">
          Pay Now
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* UPI Money Transfer */}
        <section>
          <h2 className="text-xl font-bold mb-4">UPI Money Transfer</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            <Link to="/pay" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <QrCode className="w-10 h-10 text-blue-600" />
              <span className="text-sm mt-2">Scan & Pay</span>
            </Link>
            <Link to="/recharge" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Smartphone className="w-10 h-10 text-green-600" />
              <span className="text-sm mt-2">To Mobile</span>
            </Link>
            <Link to="/wallet" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <ArrowUpFromLine className="w-10 h-10 text-purple-600" />
              <span className="text-sm mt-2">To UPI Apps</span>
            </Link>
            <Link to="/wallet" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Banknote className="w-10 h-10 text-orange-600" />
              <span className="text-sm mt-2">To Bank A/c</span>
            </Link>
            <Link to="/transactions" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Wallet className="w-10 h-10 text-yellow-500" />
              <span className="text-sm mt-2">Balance & History</span>
            </Link>
            <Link to="/wallet" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <ArrowDownToLine className="w-10 h-10 text-red-500" />
              <span className="text-sm mt-2">To Self Account</span>
            </Link>
            <Link to="/wallet" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Users className="w-10 h-10 text-pink-500" />
              <span className="text-sm mt-2">Receive Money</span>
            </Link>
          </div>
        </section>

        {/* My Paytm Section */}
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">My Paytm</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Wallet className="w-10 h-10 text-blue-600" />
              <span className="text-sm mt-2">Paytm Wallet</span>
            </div>
            <div className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Landmark className="w-10 h-10 text-green-600" />
              <span className="text-sm mt-2">Paytm Postpaid</span>
            </div>
            <div className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Users className="w-10 h-10 text-purple-600" />
              <span className="text-sm mt-2">Refer & Earn</span>
            </div>
            <div className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Banknote className="w-10 h-10 text-orange-600" />
              <span className="text-sm mt-2">Personal Loan</span>
            </div>
          </div>
        </section>

        {/* Recharge & Bills */}
        <section className="mt-12">
          <h2 className="text-xl font-bold mb-4">Recharge & Bill Payments</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            <Link to="/recharge" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Smartphone className="w-10 h-10 text-blue-600" />
              <span className="text-sm mt-2">Mobile</span>
            </Link>
            <Link to="/bills" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Landmark className="w-10 h-10 text-yellow-600" />
              <span className="text-sm mt-2">Electricity</span>
            </Link>
            <Link to="/bills" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <QrCode className="w-10 h-10 text-red-500" />
              <span className="text-sm mt-2">DTH</span>
            </Link>
            <Link to="/bills" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Banknote className="w-10 h-10 text-green-600" />
              <span className="text-sm mt-2">Gas</span>
            </Link>
            <Link to="/bills" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Landmark className="w-10 h-10 text-blue-600" />
              <span className="text-sm mt-2">Water</span>
            </Link>
            <Link to="/bills" className="flex flex-col items-center bg-white rounded-xl p-6 shadow hover:shadow-md">
              <Smartphone className="w-10 h-10 text-indigo-600" />
              <span className="text-sm mt-2">Broadband</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
