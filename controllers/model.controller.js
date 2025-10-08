import { getOne } from "../helpers/CRUD.js";
import BaseController from "./base.controller.js";


export class modelController extends BaseController{
    constructor(){
        super("models", "id")
    }

    getByBrand = async(req, res, next)=>{
        try {
            const { brand_id } = req.params 
            const result = await getOne(brand_id, this.table, "brand_id")
            res.status(200).json(result)
        } catch (err) {
            next(err)
        }
    }
}