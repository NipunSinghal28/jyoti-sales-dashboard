
import StatCard from "./StatCard";
import styles from "../styles/KPIGrid.module.css";

const kpiData = [
  {
    title: "Paid Revenue",
    value: "₹56,280",
    type: "revenue",
    change: "Revenue received",
  },
  {
    title: "Total Transactions",
    value: "36",
    type: "transactions",
    change: "All transactions",
  },
  {
    title: "Pending Payments",
    value: "6",
    type: "average",
    change: "Awaiting payment",
  },
  {
    title: "Refunded Payments",
    value: "8",
    type: "growth",
    change: "Refunded orders",
  },
];

function KPIGrid() {
  return (
    <div className={styles.kpiGrid}>
      {kpiData.map((item, index) => (
        <StatCard
          key={index}
          title={item.title}
          value={item.value}
          type={item.type}
          change={item.change}
        />
      ))}
    </div>
  );
}

export default KPIGrid;
