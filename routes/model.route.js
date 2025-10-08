import Router from "express"
import { modelController } from "../controllers/model.controller.js"

const modelRouter = Router()
const model = new modelController()

modelRouter.get("/", model.GetAll)
modelRouter.get("/:id", model.GetOne)
modelRouter.get("/brand/:brand_id", model.getByBrand)
modelRouter.post("/", model.create)
modelRouter.put("/:id", model.update)
modelRouter.delete("/:id", model.delete)

export default modelRouter