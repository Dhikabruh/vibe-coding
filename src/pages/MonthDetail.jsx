import { useParams } from "react-router-dom";

import { formatRupiah } from "../utils/formatRupiah";

export default function MonthDetail() {
  const { monthName } = useParams();

  const transactions =
    JSON.parse(
      localStorage.getItem(
        "expense-tracker-data"
      )
    ) || [];

  // Filter transaksi sesuai bulan
  const filteredTransactions =
    transactions.filter((item) => {
      const itemMonth = new Date(
        item.date
      ).toLocaleString("id-ID", {
        month: "long",
        year: "numeric",
      });

      return itemMonth === monthName;
    });

  // Group transaksi per hari
  const groupedByDay =
    filteredTransactions.reduce(
      (groups, transaction) => {

        const day = new Date(
          transaction.date
        ).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });

        if (!groups[day]) {
          groups[day] = [];
        }

        groups[day].push(transaction);

        return groups;
      },
      {}
    );

  return (
   <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-purple-950 to-indigo-950 p-6 text-white relative overflow-hidden">
    <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl"></div>
      <div className="max-w-md mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          {monthName}
        </h1>

        {Object.entries(groupedByDay).map(
          ([day, items]) => (
            <div
              key={day}
              className="mb-6"
            >

              <h2 className="text-xl font-bold mb-3">
                {day}
              </h2>

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 border-l-4 flex items-center justify-between shadow-xl ${
                      item.type === "income"
                        ? "border-green-500"
                        : "border-red-500"
                    }`}
                  >
                    <div>
                      <h2 className="font-semibold">
                        {item.name}
                      </h2>

                      <p
                        className={`text-sm mt-1 ${
                          item.type === "income"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {item.type === "income"
                          ? "+"
                          : "-"}

                       
                        {formatRupiah(
                          item.amount
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}