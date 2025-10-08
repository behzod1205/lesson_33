import pool from "../config/database.js";
import { getOne } from "../helpers/CRUD.js";
import BaseController from "./base.controller.js";


export class orderController extends BaseController{
    constructor(){
        super("orders", "id")
    }

    create = async (req, res, next)=>{
        const client = await pool.connect()
        try{
            const { customer_id, order_items } = req.body

            await client.query("BEGIN")

            const query = `
            INSERT INTO 
            orders (customer_id) 
            VALUES ($1) 
            RETURNING *;`
            const result = await client.query(query, [customer_id])

            const order = result.rows[0]

            for (let item of order_items){
                const { phone_id, quantity } = item

                const query = `
                SELECT quantity 
                FROM phones 
                WHERE id = $1;`

                const phone = await client.query(query, [phone_id])

                if (phone.rows.length === 0) return res.status(404).json({message: `Phone with id ${phone_id} not found!`})
                if(phone.rows[0].quantity<quantity) return res.status(400).json({message: `Not enough quantity for phone_id ${phone_id}`})

                const query2 = `
                INSERT INTO order_items 
                (order_id, phone_id, quantity) 
                VALUES ($1, $2, $3);`
                await client.query(query2, [order.id, phone_id, quantity])

                const query3 = `
                UPDATE phones 
                SET quantity = quantity - $1 
                WHERE id = $2;`
                await client.query(query3, [quantity, phone_id])

                await client.query("COMMIT")

                res.status(201).json({ message: "Order created successfully", order });
            }
        }catch(err){
            await client.query("ROLLBACK")
            next(err)
        }finally{
            client.release()
        }
    }

    getCustomerOrders = async (req, res, next) => {
        try {
            const { customer_id } = req.params
            const result = await getOne(customer_id, "orders", "customer_id")
            if (result.length === 0)
                return res.status(404).json({ message: "No orders found" })
            res.status(200).json(result.rows);
        } catch (err) {
            next(err);
        }
    }

    updateStatus = async(req, res, next)=>{
        try {
            const { id } = req.params
            const { status } = req.body
            const order = await this.GetOne(id, "orders")
            if (order.length === 0)
                return res.status(404).json({ message: "No orders found" })
            const query = `
            UPDATE orders 
            SET status = $1 
            WHERE id = $2 
            RETURNING *`

            const result = await pool.query(query, [status, id])
            res.status(200).json(result.rows)
        } catch (err) {
            next(err);
        }
    }
}