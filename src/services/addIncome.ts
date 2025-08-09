import api from "./Api";

export const addIncome = async (data: { amount: number; description: string }) => {
  return await api.post("/incomes/", data);
};