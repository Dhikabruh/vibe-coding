import { formatRupiah } from "../utils/formatRupiah";
import EmptyState from "./EmptyState";
import { Link } from "react-router-dom";

export default function TransactionList({
  transactions,
  onDelete,
}) {
  if (transactions.length === 0) {
    return <EmptyState />;
  }

  // Group transaksi per bulan
  const groupedTransactions = transactions.reduce(
    (groups, transaction) => {
      const month = new Date(
        transaction.date
      ).toLocaleString("id-ID", {
        month: "long",
        year: "numeric",
      });

      if (!groups[month]) {
        groups[month] = [];
      }

      groups[month].push(transaction);

      return groups;
    },
    {}
  );

  return (
    <div className="space-y-6">
      {Object.entries(groupedTransactions).map(
        ([month, items]) => (
          <div key={month}>
            <h2 className="text-white font-bold text-lg mb-3">
              {month}
            </h2>
<Link
  to={`/month/${month}`}
  className="bg-indigo-500 text-white px-4 py-2 rounded-xl inline-block mb-4"
>
  Open
</Link>

            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`bg-zinc-800 rounded-2xl p-4 border-l-4 flex items-center justify-between ${
                    item.type === "income"
                      ? "border-green-500"
                      : "border-red-500"
                  }`}
                >
                  <div>
                    <h3 className="font-medium text-white">
                      {item.name}
                    </h3>

                    <p
                      className={`text-sm mt-1 ${
                        item.type === "income"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {item.type === "income" ? "+" : "-"}
                      {formatRupiah(item.amount)}
                    </p>
                  </div>

                  <button
                    onClick={() => onDelete(item.id)}
                    className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-2 rounded-xl text-sm"
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}