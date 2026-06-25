export default function TransactionItem({
  transaction,
  deleteTransaction
}) {
  return (
    <div className="transaction">
      <div>
        <h4>{transaction.title}</h4>

        <p>{transaction.category}</p>
      </div>

      <div>
        <span>
          {transaction.type === "income"
            ? "+"
            : "-"}
          {transaction.amount}$
        </span>

        <button
          onClick={() =>
            deleteTransaction(transaction.id)
          }
        >
          Удалить
        </button>
      </div>
    </div>
  );
}