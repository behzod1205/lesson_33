import { getOne } from "../helpers/CRUD.js";
import BaseController from "./base.controller.js";


export class phoneController extends BaseController{
    constructor(){
        super("phones", "id")
    }

    getByModel = async(req, res, next)=>{
        try{
            const { model_id } = req.params
            const result = await getOne(model_id, this.table, "model_id")
            res.status(200).json(result)
        }catch(err){
            next(err)
        }
    }
}