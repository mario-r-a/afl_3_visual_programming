import z, { ZodType } from "zod"

export class OrderValidation {
    static readonly CREATE: ZodType = z.object({
        customerId: z
            .number()
            .positive({error: "Customer ID must be positive"}),
        restaurantId: z
            .number()
            .positive({error: "Customer ID must be positive"}),
        itemAmount: z
            .number()
            .min(1, {error: "Item amount must be at least 1!"})

    })
}
