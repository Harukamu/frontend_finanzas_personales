import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/token";
import { API_URL } from "../../utils/config";

type Expense = {
  date: string;
  amount: number;
};

const ExpensesChart = () => {
  const [data, setData] = useState<Expense[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get<Expense[]>(`${API_URL}/expenses/`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setData(res.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Gastos</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#4CAF50" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpensesChart;
