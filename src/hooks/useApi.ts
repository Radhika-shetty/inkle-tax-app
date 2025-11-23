import axios from "axios";
import { TaxData, Country, EditPayload } from "../types";

const BASE_URL = "https://685013d7e7c42cfd17974a33.mockapi.io";

export const useApi = () => {
  /**
   * Fetch all taxes
   */
 const getTaxes = async (): Promise<TaxData[]> => {
    // --- DELETE THE REDUNDANT 'const BASE_URL = ...' LINE HERE ---
    const response = await axios.get<TaxData[]>(`${BASE_URL}/taxes`);
    return response.data;
  };

  /**
   * Fetch countries list
   */
  const getCountries = async (): Promise<Country[]> => {
    const response = await axios.get<Country[]>(`${BASE_URL}/countries`);
    return response.data;
  };

  /**
   * Update tax record
   */
  const updateTax = async (id: string, payload: EditPayload) => {
    const response = await axios.put(`${BASE_URL}/taxes/${id}`, payload);
    return response.data;
  };

  /**
   * Create new tax
   */
  const createTax = async (payload: EditPayload) => {
    const response = await axios.post(`${BASE_URL}/taxes`, payload);
    return response.data;
  };

  /**
   * Delete tax
   */
  const deleteTax = async (id: string) => {
    const response = await axios.delete(`${BASE_URL}/taxes/${id}`);
    return response.data;
  };

  return {
    getTaxes,
    getCountries,
    updateTax,
    createTax,
    deleteTax,
  };
};
