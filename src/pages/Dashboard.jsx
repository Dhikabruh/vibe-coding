import { useEffect, useState } from "react";

import HeaderCard from "../Components/HeaderCard";
import SummaryCard from "../Components/SummaryCard";
import TransactionForm from "../Components/TransactionForm";
import TransactionList from "../Components/TransactionList";

export default function Dashboard() {
  const [transactions, setTransactions] =
    useState([]);

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] =
    useState("expense");

  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(
      "expense-tracker-data"
    );

    if (saved) {
      setTransactions(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "expense-tracker-data",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  const totalIncome = transactions
    .filter(
      (item) => item.type === "income"
    )
    .reduce(
      (acc, item) => acc + item.amount,
      0
    );

  const totalExpense = transactions
    .filter(
      (item) => item.type === "expense"
    )
    .reduce(
      (acc, item) => acc + item.amount,
      0
    );

  const totalBalance =
    totalIncome - totalExpense;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !amount) {
      setError(
        "Nama transaksi dan nominal wajib diisi."
      );

      return;
    }

    setError("");

    const newTransaction = {
      id: Date.now(),
      name,
      amount: Number(amount),
      type,
      date: new Date(),
    };

    setTransactions([
    ...transactions,
    newTransaction,
    ]);

    setName("");
    setAmount("");
    setType("expense");
  };

  const handleDelete = (id) => {
    setTransactions(
      transactions.filter(
        (item) => item.id !== id
      )
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-6 flex justify-center">
      <div className="w-full max-w-md space-y-5">
        <HeaderCard balance={totalBalance} />

        <div className="grid grid-cols-2 gap-4">
          <SummaryCard
            title="Income"
            amount={totalIncome}
            type="income"
          />

          <SummaryCard
            title="Expense"
            amount={totalExpense}
            type="expense"
          />
        </div>

        <TransactionForm
          name={name}
          setName={setName}
          amount={amount}
          setAmount={setAmount}
          type={type}
          setType={setType}
          onSubmit={handleSubmit}
          error={error}
        />

        <div className="bg-zinc-900 rounded-3xl p-5 shadow-xl border border-zinc-800">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-semibold text-white">
              Transaction History
            </h2>

            <span className="text-sm text-zinc-400">
              {transactions.length} transaksi
            </span>
          </div>

          <TransactionList
            transactions={transactions}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}