import BaseController from "./base.controller.js";


export class customerController extends BaseController{
    constructor(){
        super("customers", "id")
    }
}