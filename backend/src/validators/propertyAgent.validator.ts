import { z } from "zod";

export const createPropertyAgentSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: z.string().trim().email("Valid email is required"),
  mobileNumber: z.string().trim().min(7, "Mobile number is required"),
});

export const updatePropertyAgentSchema = createPropertyAgentSchema;