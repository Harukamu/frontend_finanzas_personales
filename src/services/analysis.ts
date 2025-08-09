import api from "./Api";
import type { MonthlyData} from "../services/login_auth";

export const fetchIncomesMonthly = async (): Promise<MonthlyData[]> => {
  const response = await api.get<MonthlyData[]>("/incomes/monthly-summary/");
  return response.data;
};

export const fetchExpensesMonthly = async (): Promise<MonthlyData[]> => {
  const response = await api.get<MonthlyData[]>("/expenses/monthly-summary/");
  return response.data;
};

