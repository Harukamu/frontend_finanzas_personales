// src/services/categoryService.ts
import axios from "axios";
import { API_URL } from "../utils/config";
import { getToken } from "../utils/token";

export interface RankingItem {
  category: string;
  total: number;
}

export const getCategoryRanking = async (): Promise<RankingItem[]> => {
  const response = await axios.get<RankingItem[]>(`${API_URL}/ranking/`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  return response.data;
};
