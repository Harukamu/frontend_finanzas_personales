import api from "../services/Api";
export const getIncomes = () => api.get<Income[]>("/incomes/");
export const getExpenses = () => api.get<Expense[]>("/expenses/");

export const postIncome = (data: {
  amount: number;
  source: string;
  date: string;
}) => api.post("/incomes/", data);

export const postExpense = (data: {
  amount: number;
  category: string;
  description: string;
  date: string;
}) => api.post("/expenses/", data);

export interface Income {
  id: number;
  amount: number;
  source: string;
  date: string;
}

export interface Expense {
  id: number;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export const deleteExpense = (id: number) => api.delete(`/expenses/${id}/`);

export const updateExpense = (id: number, data: any) => 
 api.put(`/expenses/${id}/`,data);

export const deleteIncome = (id: number) => api.delete(`/incomes/${id}/`);

export const updateIncome = (id: number, data: { amount: number; source: string; date: string }) =>
  api.put(`/incomes/${id}/`, data);