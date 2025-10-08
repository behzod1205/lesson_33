import { Router } from "express";
import brandRouter from "./brand.route.js";
import modelRouter from "./model.route.js";
import phoneRouter from "./phone.route.js";
import customerRouter from "./customer.route.js";
import orderRouter from "./order.route.js";

const MainRouter = Router()

MainRouter.use("/brands", brandRouter)
MainRouter.use("/models", modelRouter)
MainRouter.use("/phones", phoneRouter)
MainRouter.use("/customers", customerRouter)
MainRouter.use("/orders", orderRouter)

export default MainRouter