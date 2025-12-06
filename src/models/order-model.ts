import { Order } from "../../generated/prisma/client"

export interface OrderCreateRequest {
    customerId: number
    restaurantId: number
    amount: number
}

export interface OrderResponse extends OrderCreateRequest {
    id: number
    orderTime: string
    etaMinutes: string
}

function calculateETA(amount: number, orderTime: Date): string {
    const totalMinutes = (amount * 10) + 10; // Algoritma dari soalnya
    const etaDate = new Date(orderTime);
    etaDate.setMinutes(etaDate.getMinutes() + totalMinutes);

    return etaDate.toLocaleString('id-ID', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

export function toOrderResponseList(prismaOrders: Order[]): OrderResponse[] {
    return prismaOrders.map((o) => toOrderResponse(o))
}

export function toOrderResponse(prismaOrder: Order): OrderResponse {
    const formattedOrderTime = prismaOrder.order_time.toLocaleString('id-ID', {
        timeZone: 'Asia/Jakarta',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    return {
        id: prismaOrder.id,
        customerId: prismaOrder.customer_id,
        restaurantId: prismaOrder.restaurant_id,
        amount: prismaOrder.amount,
        orderTime: prismaOrder.order_time instanceof Date ? prismaOrder.order_time.toISOString() : String(prismaOrder.order_time),
        etaMinutes: calculateETA(prismaOrder.amount, prismaOrder.order_time)
    }
}