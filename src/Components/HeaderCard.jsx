import { formatRupiah } from "../utils/formatRupiah";

export default function HeaderCard({ balance }) {
  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-6 shadow-2xl">
      <p className="text-sm opacity-80 text-white">
        Total Balance
      </p>

      <h1 className="text-4xl font-bold mt-2 text-white">
        {formatRupiah(balance)}
      </h1>
    </div>
  );
}