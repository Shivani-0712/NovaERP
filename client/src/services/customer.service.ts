import api from "../api/axios";

export const getCustomers = async () => {
  const response = await api.get("/customers");
  return response.data;
};

export const createCustomer = async (customer: any) => {
  const response = await api.post("/customers", customer);
  return response.data;
};

export const updateCustomer = async (
  id: number,
  customer: any
) => {
  const response = await api.put(
    `/customers/${id}`,
    customer
  );

  return response.data;
};

export const deleteCustomer = async (id: number) => {
  const response = await api.delete(
    `/customers/${id}`
  );

  return response.data;
};