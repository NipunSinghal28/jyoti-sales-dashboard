import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryGrid from './components/SummaryGrid';
import TransactionsTable from './components/TransactionsTable';
import { getJson } from './api';
import styles from './App.module.css';

const initialFilters = { status: 'All', startDate: '', endDate: '' };

function App() {
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchDashboard() {
      try {
        const [summaryData, transactionData] = await Promise.all([
          getJson('summary.json'),
          getJson('transactions.json'),
        ]);

        if (!Array.isArray(transactionData)) {
          throw new Error('The transactions response is not a valid list.');
        }

        if (!cancelled) {
          setSummary(summaryData);
          setTransactions(transactionData);
          setError('');
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(loadError.message || 'Unable to load dashboard data.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchDashboard();
    return () => { cancelled = true; };
  }, [reloadKey]);

  const invalidDateRange = Boolean(
    filters.startDate && filters.endDate && filters.startDate > filters.endDate
  );

  const filteredTransactions = useMemo(() => {
    if (invalidDateRange) return [];

    return transactions.filter((transaction) => {
      const matchesStatus = filters.status === 'All' || transaction.status === filters.status;
      const matchesStart = !filters.startDate || transaction.date >= filters.startDate;
      const matchesEnd = !filters.endDate || transaction.date <= filters.endDate;
      return matchesStatus && matchesStart && matchesEnd;
    });
  }, [transactions, filters, invalidDateRange]);

  const updateFilter = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const resetFilters = () => setFilters(initialFilters);
  const retryLoading = () => {
    setLoading(true);
    setError('');
    setReloadKey((current) => current + 1);
  };
  const hasActiveFilters = filters.status !== 'All' || filters.startDate || filters.endDate;

  return (
    <div className={styles.dashboard}>
      <Sidebar />
      <main className={styles.mainContent}>
        <Header />
        <section className={styles.dashboardContent} id="overview">
          <div className={styles.pageHeading}>
            <div>
              <p className={styles.eyebrow}>SALES OVERVIEW</p>
              <h1>Overview</h1>
              <p className={styles.subtitle}>Track revenue and monitor your latest transactions.</p>
            </div>
            <div className={styles.dateLabel}>November 2026</div>
          </div>

          {loading ? (
            <div className={styles.messagePanel} role="status">Loading your sales dashboard…</div>
          ) : error ? (
            <div className={styles.messagePanel} role="alert">
              <strong>We couldn't load the dashboard.</strong>
              <span>{error}</span>
              <button className={styles.retryButton} onClick={retryLoading}>Try again</button>
            </div>
          ) : (
            <>
              <SummaryGrid summary={summary} />
              <section className={styles.transactionsSection} aria-labelledby="transactions-heading">
                <div className={styles.sectionHeading}>
                  <div>
                    <h2 id="transactions-heading">Transactions</h2>
                    <p>Review and filter your sales activity.</p>
                  </div>
                  <span className={styles.resultCount}>{filteredTransactions.length} of {transactions.length} records</span>
                </div>

                <div className={styles.filters}>
                  <label className={styles.filterField}>
                    <span>Payment status</span>
                    <select name="status" value={filters.status} onChange={updateFilter}>
                      <option value="All">All statuses</option>
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Refunded">Refunded</option>
                    </select>
                  </label>
                  <label className={styles.filterField}>
                    <span>From date</span>
                    <input type="date" name="startDate" value={filters.startDate} max={filters.endDate || undefined} onChange={updateFilter} />
                  </label>
                  <label className={styles.filterField}>
                    <span>To date</span>
                    <input type="date" name="endDate" value={filters.endDate} min={filters.startDate || undefined} onChange={updateFilter} />
                  </label>
                  <button className={styles.resetButton} onClick={resetFilters} disabled={!hasActiveFilters}>Reset filters</button>
                </div>

                {invalidDateRange && (
                  <p role="alert" className={styles.dateError}>Invalid date range. The From date must be on or before the To date.</p>
                )}
                <TransactionsTable transactions={filteredTransactions} />
              </section>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
