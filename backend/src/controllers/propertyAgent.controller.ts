import { Request, Response, NextFunction } from "express";
import { PropertyAgentService } from "../services/propertyAgent.service";
import {
  createPropertyAgentSchema,
  updatePropertyAgentSchema,
} from "../validators/propertyAgent.validator";

export class PropertyAgentController {
  constructor(private service: PropertyAgentService) {}

  create = (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = createPropertyAgentSchema.parse(req.body);
      const agent = this.service.create(input);
      res.status(201).json(agent);
    } catch (error) {
      next(error);
    }
  };

  findAll = (_req: Request, res: Response, next: NextFunction) => {
    try {
      const agents = this.service.findAll();
      res.status(200).json(agents);
    } catch (error) {
      next(error);
    }
  };

  findById = (req: Request, res: Response, next: NextFunction) => {
    try {
      const agent = this.service.findById(req.params.id);
      res.status(200).json(agent);
    } catch (error) {
      next(error);
    }
  };

  update = (req: Request, res: Response, next: NextFunction) => {
    try {
      const input = updatePropertyAgentSchema.parse(req.body);
      const agent = this.service.update(req.params.id, input);
      res.status(200).json(agent);
    } catch (error) {
      next(error);
    }
  };

  delete = (req: Request, res: Response, next: NextFunction) => {
    try {
      this.service.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}