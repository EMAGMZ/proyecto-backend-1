import { Router } from "express";
import { validateService, validateServiceTypes } from "../middlewares/validateService.middleware.js";
import { getServices, getServiceById, createService, updateService, deleteService } from "../controllers/services.controller.js";

const router = Router();

router.get("/", getServices);

router.get("/:sid", getServiceById);

router.post("/", validateService, validateServiceTypes, createService);

router.put("/:sid", validateServiceTypes, updateService);

router.delete("/:sid", deleteService);

export default router;