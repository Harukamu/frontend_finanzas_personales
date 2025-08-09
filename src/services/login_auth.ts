export interface LoginResponse {
  access: string;
  refresh: string;
};

// src/types/types.ts
export interface MonthlyData {
  month: string; 
  total: number;          // o Date si prefieres
  total_income: number;
  total_expenses: number;
  saved_amount: number;
  goal: number;
}


export interface RefreshResponse {
  access: string;
}
