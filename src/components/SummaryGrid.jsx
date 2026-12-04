import { Clock3, CreditCard, RotateCcw, Wallet } from 'lucide-react';
import StatCard from './StatCard';
import styles from '../styles/SummaryGrid.module.css';

function SummaryGrid({ summary }) {
  const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: summary?.currency || 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0);

  const cards = [
    { title: 'Paid revenue', value: formatCurrency(summary?.paidRevenue), note: 'Successfully collected', Icon: Wallet, tone: 'revenue' },
    { title: 'Total transactions', value: summary?.totalTransactions ?? 0, note: 'Across all payment statuses', Icon: CreditCard, tone: 'transactions' },
    { title: 'Pending payments', value: summary?.pendingTransactions ?? 0, note: 'Awaiting payment', Icon: Clock3, tone: 'pending' },
    { title: 'Refunded payments', value: summary?.refundedTransactions ?? 0, note: 'Returned to customers', Icon: RotateCcw, tone: 'refunded' },
  ];

  return (
    <section className={styles.summaryGrid} aria-label="Sales summary">
      {cards.map(({ title, value, note, Icon, tone }) => (
        <StatCard key={title} title={title} value={value} description={note} Icon={Icon} tone={tone} />
      ))}
    </section>
  );
}

export default SummaryGrid;
