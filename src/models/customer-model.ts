import { Customer } from "../../generated/prisma/client"

export interface CustomerResponse{
    id: number
    name: string
    phone: string
}

export interface CustomerCreateRequest{
    name: string
    phone: string
}

export interface CustomerUpdateRequest{
    name?: string
    phone?: string
}

export function toCustomerResponseList(prismaCustomers: Customer[]): CustomerResponse[] {
    return prismaCustomers.map((c) => toCustomerResponse(c))
}

export function toCustomerResponse(prismaCustomer: Customer): CustomerResponse{
    return {
        id: prismaCustomer.id,
        name: prismaCustomer.name,
        phone: prismaCustomer.phone
    }
}