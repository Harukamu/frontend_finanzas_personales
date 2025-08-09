import IncomesChart from "./charts/IncomesChart";
import ExpensesChart from "./charts/ExpensesChart";

const ChartPanel = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <IncomesChart />
      <ExpensesChart />
   
    </div>
  );
};

export default ChartPanel;
