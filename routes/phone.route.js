import { Router } from "express";
import { phoneController } from "../controllers/phone.controller.js";

const phoneRouter = Router()
const phone = new phoneController()

phoneRouter.get("/", phone.GetAll)
phoneRouter.get("/:id", phone.GetOne)
phoneRouter.get("/model/:model_id", phone.getByModel)
phoneRouter.post("/", phone.create)
phoneRouter.put("/:id", phone.update)
phoneRouter.delete("/:id", phone.delete)

export default phoneRouter