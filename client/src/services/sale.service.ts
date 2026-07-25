import api from "../api/axios";

export const getSales = async () => {
  const response = await api.get("/sales");
  return response.data;
};

export const createSale = async (sale: any) => {
  const response = await api.post("/sales", sale);
  return response.data;
};

export const deleteSale = async (id: number) => {
  const response = await api.delete(`/sales/${id}`);
  return response.data;
};