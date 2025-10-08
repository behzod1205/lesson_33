import { Router } from "express";
import { brandController } from "../controllers/brand.controller.js";

const brandRouter = Router()
const brand = new brandController()

brandRouter.get("/", brand.GetAll)
brandRouter.get("/:id", brand.GetOne)
brandRouter.post("/", brand.create)
brandRouter.put("/:id", brand.update)
brandRouter.delete("/:id", brand.delete)

export default brandRouter