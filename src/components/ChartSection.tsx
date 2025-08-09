import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line } from "recharts";
import type { MonthlyData } from "../services/login_auth";
import '../style/ChartSection.css'

interface ChartSectionProps {
  title: string;
  data: MonthlyData[];
  strokeColor: string;
}

const ChartSection = ({ title, data, strokeColor }: ChartSectionProps) => {return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="total" stroke={strokeColor} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartSection;