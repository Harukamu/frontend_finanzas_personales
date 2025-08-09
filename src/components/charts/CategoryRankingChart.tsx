import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import axios from "axios";
import { getToken } from "../../utils/token";
import { API_URL } from "../../utils/config";

type Category = {
  category: string;
  total: number;
};

const CategoryRankingChart = () => {
  const [data, setData] = useState<Category[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get<Category[]>(`${API_URL}/expenses/top-expenses/`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setData(res.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Ranking de Gastos por Categoría</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" fill="#FF6B6B" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryRankingChart;
