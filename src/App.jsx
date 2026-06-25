import { useState, useEffect } from "react";

import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";


function App() {
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem("transactions")) || []
  );

  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("none");

  useEffect(() => {
    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  function addTransaction(transaction) {
    setTransactions(prev => [
      ...prev,
      {
        ...transaction,
        id: Date.now()
      }
    ]);
  }

  function deleteTransaction(id) {
    setTransactions(
      transactions.filter(item => item.id !== id)
    );
  }

  let filteredTransactions = [...transactions];

  if (filter !== "all") {
    filteredTransactions = filteredTransactions.filter(
      item => item.category === filter
    );
  }

  if (sort === "asc") {
    filteredTransactions.sort(
      (a, b) => a.amount - b.amount
    );
  }

  if (sort === "desc") {
    filteredTransactions.sort(
      (a, b) => b.amount - a.amount
    );
  }

  const income = transactions
    .filter(item => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = income - expense;

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="stats">
        <div>
          <h3>Баланс</h3>
          <p>{balance}$</p>
        </div>

        <div>
          <h3>Доходы</h3>
          <p>{income}$</p>
        </div>

        <div>
          <h3>Расходы</h3>
          <p>{expense}$</p>
        </div>
      </div>

      <TransactionForm
        addTransaction={addTransaction}
      />

      <div className="filters">
        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">Все категории</option>
          <option value="Food">Еда</option>
          <option value="Transport">Транспорт</option>
          <option value="Entertainment">
            Развлечения
          </option>
          <option value="Salary">Зарплата</option>
        </select>

        <select
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="none">
            Без сортировки
          </option>

          <option value="asc">
            По возрастанию
          </option>

          <option value="desc">
            По убыванию
          </option>
        </select>
      </div>

      <TransactionList
        transactions={filteredTransactions}
        deleteTransaction={deleteTransaction}
      />
    </div>
  );
}

export default App;