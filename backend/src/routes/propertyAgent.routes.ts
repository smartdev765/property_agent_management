import { Router } from "express";
import { PropertyAgentRepository } from "../repositories/propertyAgent.repository";
import { PropertyAgentService } from "../services/propertyAgent.service";
import { PropertyAgentController } from "../controllers/propertyAgent.controller";

const router = Router();

const repository = new PropertyAgentRepository();
const service = new PropertyAgentService(repository);
const controller = new PropertyAgentController(service);

router.post("/", controller.create);
router.get("/", controller.findAll);
router.get("/:id", controller.findById);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;