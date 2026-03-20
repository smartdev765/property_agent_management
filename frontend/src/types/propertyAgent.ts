export interface PropertyAgent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyAgentPayload {
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
}