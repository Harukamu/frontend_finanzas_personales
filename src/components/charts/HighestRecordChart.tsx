import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/token";
import { API_URL } from "../../utils/config";

const COLORS = ["#4CAF50", "#FF6B6B", "#2196F3"];

const HighestRecordChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get<[]>(`${API_URL}/expenses/highest-records/`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setData(res.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Comparativo de Montos Más Altos</h3>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="type"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HighestRecordChart;
