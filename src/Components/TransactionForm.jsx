export default function TransactionForm({
  name,
  setName,
  amount,
  setAmount,
  type,
  setType,
  onSubmit,
  error,
}) {
  return (
    <div className="bg-zinc-900 rounded-3xl p-5 shadow-xl border border-zinc-800">
      <h2 className="text-lg font-semibold text-white mb-5">
        Add Transaction
      </h2>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="text-sm text-zinc-400 block mb-2">
            Transaction Name
          </label>

          <input
            type="text"
            placeholder="Contoh: Jajan"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none"
          />
        </div>

        <div>
          <label className="text-sm text-zinc-400 block mb-2">
            Amount
          </label>

          <input
            type="number"
            placeholder="Masukkan nominal"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setType("income")}
            className={`rounded-xl py-3 font-medium ${
              type === "income"
                ? "bg-green-500 text-white"
                : "bg-zinc-800 border border-zinc-700 text-white"
            }`}
          >
            Income
          </button>

          <button
            type="button"
            onClick={() => setType("expense")}
            className={`rounded-xl py-3 font-medium ${
              type === "expense"
                ? "bg-red-500 text-white"
                : "bg-zinc-800 border border-zinc-700 text-white"
            }`}
          >
            Expense
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-indigo-500 hover:bg-indigo-600 transition-all rounded-xl py-3 font-semibold text-white"
        >
          Tambah Transaksi
        </button>
      </form>
    </div>
  );
}