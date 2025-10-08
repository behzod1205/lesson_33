import { Router } from "express";
import { customerController } from "../controllers/customer.controller.js";

const customerRouter = Router()
const customer = new customerController()

customerRouter.get("/", customer.GetAll)
customerRouter.get("/:id", customer.GetOne)
customerRouter.post("/", customer.create)
customerRouter.put("/:id", customer.update)
customerRouter.delete("/:id", customer.delete)

export default customerRouter