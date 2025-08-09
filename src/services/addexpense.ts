import api from "./Api";

export const addExpense = async (
  data: { 
    amount: number; 
    description: string;
    category: string;
  }) => {
  return await api.post("/expenses/", data);
};