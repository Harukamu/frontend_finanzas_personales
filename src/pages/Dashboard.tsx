import { useEffect, useState } from "react";
import { getIncomes, getExpenses } from "../services/financeService";
import type { Income, Expense } from "../services/financeService";
import SummaryPanel from "../components/SummaryPanel";
import ChartPanel from "../components/ChartPanel";
import "./Dashboard.css";

const Dashboard = () => {
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
 

  useEffect(() => {
    Promise.all([getIncomes(), getExpenses()])
      .then(([incomeRes, expenseRes]) => {
        setIncomes(incomeRes.data);
        setExpenses(expenseRes.data);
      })
      .catch((error) => console.error("Error loading data:", error));
  }, []);

  return (
    <div className="dashboard-container">
      <h2>Resumen Financiero</h2>
      <SummaryPanel incomes={incomes} expenses={expenses} />
      <ChartPanel />
      <div className="dashboard-buttons">
        <button onClick={() => window.location.href = "/add-income"}>+ Ingreso</button>
        <button onClick={() => window.location.href = "/add-expense"}>+ Gasto</button>
      </div>
    </div>
  );
};

export default Dashboard;