import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getUsers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createUser = async (newUser) => {
  const response = await axios.post(API_URL, newUser);
  return response.data;
};

export const updateUser = async (id, updatedUser) => {
  const response = await axios.put(`${API_URL}/${id}`, updatedUser);
  return response.data;
};

export const deleteUser = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};