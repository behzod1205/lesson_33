import { Router } from "express";
import { orderController } from "../controllers/order.controller.js";

const orderRouter = Router()
const order = new orderController()

orderRouter.get("/", order.GetAll)
orderRouter.get("/:id", order.GetOne)
orderRouter.get("/customer/:customer_id	", order.getCustomerOrders)
orderRouter.post("/", order.create)
orderRouter.patch("/orders/:id/status", order.updateStatus)
orderRouter.delete("/:id", order.delete)

export default orderRouter