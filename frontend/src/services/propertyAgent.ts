import axios from "axios";
import type { PropertyAgent, PropertyAgentPayload } from "../types/propertyAgent";

const api = axios.create({
  baseURL: "http://localhost:3000/api/property-agents",
});

export const getPropertyAgents = async (): Promise<PropertyAgent[]> => {
  const response = await api.get("/");
  return response.data;
};

export const getPropertyAgentById = async (id: string): Promise<PropertyAgent> => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createPropertyAgent = async (
  payload: PropertyAgentPayload
): Promise<PropertyAgent> => {
  const response = await api.post("/", payload);
  return response.data;
};

export const updatePropertyAgent = async (
  id: string,
  payload: PropertyAgentPayload
): Promise<PropertyAgent> => {
  const response = await api.put(`/${id}`, payload);
  return response.data;
};

export const deletePropertyAgent = async (id: string): Promise<void> => {
  await api.delete(`/${id}`);
};