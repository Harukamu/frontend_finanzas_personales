import type { Income, Expense } from "../services/financeService";


type Props = {
  incomes: Income[];
  expenses: Expense[];
};

const SummaryPanel = ({ incomes, expenses }: Props) => {
  const totalIncome = incomes.reduce((acc, i) => acc + parseFloat(i.amount), 0);
  const totalExpense = expenses.reduce((acc, e) => acc + parseFloat(e.amount), 0);
  

  return (
    <div className="summary-panel">
      <div className="summary-card income">Ingreso Total: S/. {totalIncome.toFixed(2)}</div>
      <div className="summary-card expense">Gasto Total: S/. {totalExpense.toFixed(2)}</div>
      
    </div>
  );
};

export default SummaryPanel;
