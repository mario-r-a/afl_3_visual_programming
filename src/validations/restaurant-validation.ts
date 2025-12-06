import z, { ZodType } from "zod"

export class RestaurantValidation {
    static readonly CREATE: ZodType = z.object({
        name: z
            .string({error: "Name must be string!",})
            .min(1, {error: "Name can not be empty!",})
            .max(100,{error: "Name is too long!",}),
        description: z
            .string({error: "Description must be string!",})
            .min(1, {error: "Description can not be empty!",}),
        isOpen: z
            .boolean()
            .optional()
    })

    static readonly UPDATE: ZodType = z.object({
        name: z
            .string({error: "Name must be string!",})
            .min(1, {error: "Name can not be empty!",})
            .max(100,{error: "Name is too long!",})
            .optional(),
        description: z
            .string({error: "Description must be string!",})
            .min(1, {error: "Description can not be empty!",})
            .optional(),
        isOpen: z
            .boolean()
            .optional()
    })
}
