import ExpenseGraph from "./ExpensePieChart"
import ExpenseBarGraph from "./ExpensePieChart";
import "../styles/GraphSection.css"

function GraphSection() {
  return (
    <div className="graph-container">
      <ExpenseGraph />
      <ExpenseBarGraph />
    </div>
  );
}

export default GraphSection;