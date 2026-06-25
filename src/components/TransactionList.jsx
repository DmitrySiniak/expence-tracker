import TransactionItem from "./TransactionItem";

export default function TransactionList({
  transactions,
  deleteTransaction
}) {
  if (transactions.length === 0) {
    return (
      <p className="empty">
        Нет операций
      </p>
    );
  }

  return (
    <div>
      {transactions.map(transaction => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          deleteTransaction={deleteTransaction}
        />
      ))}
    </div>
  );
}