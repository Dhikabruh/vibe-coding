import { formatRupiah } from "../utils/formatRupiah";

export default function SummaryCard({
  title,
  amount,
  type,
  date
}) {
  return (
    <div
      className={`rounded-2xl p-4 shadow-lg border ${
        type === "income"
          ? "bg-zinc-900 border-green-500/30"
          : "bg-zinc-900 border-red-500/30"
      }`}
    >
      <p className="text-sm text-zinc-400">
        {title}
      </p>

      <h2
        className={`text-xl font-bold mt-2 ${
          type === "income"
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {formatRupiah(amount)}
      </h2>
    </div>
  );
}


// date: new Date(),