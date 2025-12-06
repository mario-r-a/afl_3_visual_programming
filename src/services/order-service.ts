import { Order } from "../../generated/prisma/client"
import { ResponseError } from "../error/response-error"
import { OrderCreateRequest, OrderResponse, toOrderResponse, toOrderResponseList } from "../models/order-model"
import { prismaClient } from "../utils/database-util"
import { OrderValidation } from "../validations/order-validation"
import { Validation } from "../validations/validation"

export class OrderService {
    static async getAllOrders(): Promise<OrderResponse[]> {
        const orders = await prismaClient.order.findMany()
        return toOrderResponseList(orders)
    }

    // Khusus untuk keperluan soal
    static async getOrdersByCustomer(customerId: number): Promise<OrderResponse[]> {
        const orders = await prismaClient.order.findMany({
            where: { customer_id: customerId },
        })
        return toOrderResponseList(orders)
    }

    // Khusus untuk keperluan soal
    static async getOrdersByRestaurant(restaurantId: number): Promise<OrderResponse[]> {
        const orders = await prismaClient.order.findMany({
            where: { restaurant_id: restaurantId },
        })
        return toOrderResponseList(orders)
    }

    // Function untuk cek, tapi ga kepake sih
    static async checkOrderExists(id: number): Promise<Order> {
        const order = await prismaClient.order.findUnique({
            where: { id },
        })
        if (!order) {
            throw new ResponseError(404, "Order not found!")
        }
        return order
    }

    static async createOrder(reqData: OrderCreateRequest): Promise<string> {
        const validated = Validation.validate(OrderValidation.CREATE, reqData)
        await prismaClient.order.create({
            data: {
                customer_id: validated.customerId,
                restaurant_id: validated.restaurantId,
                amount: validated.amount,
                order_time: new Date()
            },
        })
        return "Order has been created successfully!"
    }
}