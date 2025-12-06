import { Request, Response, NextFunction } from "express"
import { OrderCreateRequest } from "../models/order-model"
import { OrderService } from "../services/order-service"

export class OrderController {
    // Get All
    static async getAllOrders(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await OrderService.getAllOrders()
            res.status(200).json({ data })
        } catch (error) {
            next(error)
        }
    }

    // Get by Customer
    static async getOrdersByCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = Number(req.params.customerId)
            const data = await OrderService.getOrdersByCustomer(customerId)
            res.status(200).json({ data })
        } catch (error) {
            next(error)
        }
    }

    // Get by Restaurant
    static async getOrdersByRestaurant(req: Request, res: Response, next: NextFunction) {
        try {
            const restaurantId = Number(req.params.restaurantId)
            const data = await OrderService.getOrdersByRestaurant(restaurantId)
            res.status(200).json({ data })
        } catch (error) {
            next(error)
        }
    }

    // Create
    static async createOrder(req: Request, res: Response, next: NextFunction) {
        try {
            const reqData = req.body as OrderCreateRequest
            const message = await OrderService.createOrder(reqData)
            res.status(200).json({ message })
        } catch (error) {
            next(error)
        }
    }
}