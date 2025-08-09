import { useEffect, useState } from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { fetchExpensesMonthly } from "../services/analysis";
import type { MonthlyData } from "../services/login_auth";

const Expenses = () => {
  const [expenseData, setExpenseData] = useState<MonthlyData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchExpensesMonthly();
        setExpenseData(data);
      } catch (err) {
        setError("No se pudo cargar el resumen de gastos.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="page">
      <h2>Resumen de Gastos</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p>{error}</p>
      ) : expenseData.length === 0 ? (
        <p>No hay gastos registrados.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={expenseData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month_trunc" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#ff6f61" />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default Expenses;
