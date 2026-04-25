import axios from "axios";

const BASE_URL = "https://localhost:7199/api";

export const getEmployees = () =>
  axios.get(`${BASE_URL}/Employees`);

export const addEmployee = (data) =>
  axios.post(`${BASE_URL}/Employees`, data);

export const updateEmployee = (id, data) =>
  axios.put(`${BASE_URL}/Employees/${id}`, data);

export const deleteEmployee = (id) =>
  axios.delete(`${BASE_URL}/Employees/${id}`);