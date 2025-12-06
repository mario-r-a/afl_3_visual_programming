import z, { ZodType } from "zod"

export class CustomerValidation {
    static readonly CREATE: ZodType = z.object({
        name: z
            .string({error: "Name must be string!",})
            .min(1, {error: "Name can not be empty!",})
            .max(100,{error: "Name is too long!",}),
        phone: z
            .string({error: "Phone must be string!",})
            .min(1, {error: "Phone can not be empty!",})
            .max(30,{error: "Phone is too long!",})
    })

    static readonly UPDATE: ZodType = z.object({
        name: z
            .string({error: "Name must be string!",})
            .min(1, {error: "Name can not be empty!",})
            .max(100,{error: "Name is too long!",})
            .optional(),
        phone: z
            .string({error: "Phone must be string!",})
            .min(1, {error: "Phone can not be empty!",})
            .max(30,{error: "Phone is too long!",})
            .optional()
    })
}
