import {
  CreatePropertyAgentInput,
  PropertyAgent,
  UpdatePropertyAgentInput,
} from "../models/propertyAgent";
import { PropertyAgentRepository } from "../repositories/propertyAgent.repository";
import { AppError } from "../errors/AppError";
import { generateId } from "../utils/generateId";

export class PropertyAgentService {
  constructor(private repository: PropertyAgentRepository) {}

  create(input: CreatePropertyAgentInput): PropertyAgent {
    const existing = this.repository.findByEmail(input.email);
    if (existing) {
      throw new AppError("Email already exists", 409);
    }

    const now = new Date().toISOString();

    const agent: PropertyAgent = {
      id: generateId(),
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email: input.email.trim().toLowerCase(),
      mobileNumber: input.mobileNumber.trim(),
      createdAt: now,
      updatedAt: now,
    };

    return this.repository.create(agent);
  }

  findAll(): PropertyAgent[] {
    return this.repository.findAll();
  }

  findById(id: string): PropertyAgent {
    const agent = this.repository.findById(id);
    if (!agent) {
      throw new AppError("Property Agent not found", 404);
    }
    return agent;
  }

  update(id: string, input: UpdatePropertyAgentInput): PropertyAgent {
    const existing = this.repository.findById(id);
    if (!existing) {
      throw new AppError("Property Agent not found", 404);
    }

    const duplicate = this.repository.findByEmail(input.email);
    if (duplicate && duplicate.id !== id) {
      throw new AppError("Email already exists", 409);
    }

    const updated: PropertyAgent = {
      ...existing,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      email: input.email.trim().toLowerCase(),
      mobileNumber: input.mobileNumber.trim(),
      updatedAt: new Date().toISOString(),
    };

    return this.repository.update(id, updated);
  }

  delete(id: string): void {
    const existing = this.repository.findById(id);
    if (!existing) {
      throw new AppError("Property Agent not found", 404);
    }

    this.repository.delete(id);
  }
}