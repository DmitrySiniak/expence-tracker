import { useState } from "react";

export default function TransactionForm({
  addTransaction
}) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !amount) {
      alert("Заполните все поля");
      return;
    }

    addTransaction({
      title,
      amount: Number(amount),
      type,
      category
    });

    setTitle("");
    setAmount("");
  }

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
    >
      <input
        placeholder="Название"
        value={title}
        onChange={e =>
          setTitle(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Сумма"
        value={amount}
        onChange={e =>
          setAmount(e.target.value)
        }
      />

      <select
        value={type}
        onChange={e =>
          setType(e.target.value)
        }
      >
        <option value="expense">
          Расход
        </option>

        <option value="income">
          Доход
        </option>
      </select>

      <select
        value={category}
        onChange={e =>
          setCategory(e.target.value)
        }
      >
        <option value="Food">
          Еда
        </option>

        <option value="Transport">
          Транспорт
        </option>

        <option value="Entertainment">
          Развлечения
        </option>

        <option value="Salary">
          Зарплата
        </option>
      </select>

      <button>Добавить</button>
    </form>
  );
}