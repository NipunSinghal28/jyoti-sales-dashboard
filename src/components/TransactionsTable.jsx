import styles from '../styles/TransactionsTable.module.css';

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

function TransactionsTable({ transactions }) {
  if (transactions.length === 0) {
    return (
      <div className={styles.emptyState}>
        <strong>No transactions found</strong>
        <span>Try changing the selected status or date range.</span>
      </div>
    );
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date</th>
            <th>Product</th>
            <th className={styles.numeric}>Qty</th>
            <th>Channel</th>
            <th className={styles.numeric}>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td className={styles.transactionId}>{transaction.id}</td>
              <td>{dateFormatter.format(new Date(`${transaction.date}T00:00:00`))}</td>
              <td className={styles.product}>{transaction.product}</td>
              <td className={styles.numeric}>{transaction.quantity}</td>
              <td>{transaction.channel}</td>
              <td className={styles.numeric}>{currencyFormatter.format(transaction.amount)}</td>
              <td><span className={`${styles.status} ${styles[transaction.status.toLowerCase()]}`}>{transaction.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionsTable;
