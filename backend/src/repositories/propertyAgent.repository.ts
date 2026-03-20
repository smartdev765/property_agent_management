import { PropertyAgent } from "../models/propertyAgent";

export class PropertyAgentRepository {
  private agents = new Map<string, PropertyAgent>();

  findAll(): PropertyAgent[] {
    return Array.from(this.agents.values());
  }

  findById(id: string): PropertyAgent | undefined {
    return this.agents.get(id);
  }

  findByEmail(email: string): PropertyAgent | undefined {
    return Array.from(this.agents.values()).find(
      (agent) => agent.email.toLowerCase() === email.toLowerCase()
    );
  }

  create(agent: PropertyAgent): PropertyAgent {
    this.agents.set(agent.id, agent);
    return agent;
  }

  update(id: string, agent: PropertyAgent): PropertyAgent {
    this.agents.set(id, agent);
    return agent;
  }

  delete(id: string): boolean {
    return this.agents.delete(id);
  }
}