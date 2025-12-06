import { Restaurant } from "../../generated/prisma/client"

export interface RestaurantResponse{
    id: number
    name: string
    description: string
    isOpen: boolean
}

export interface RestaurantCreateRequest{
    name: string
    description: string
    isOpen: boolean
}

export interface RestaurantUpdateRequest{
    name?: string
    description?: string
    isOpen?: boolean
}

export function toRestaurantResponseList(prismaRestaurants: Restaurant[]): RestaurantResponse[] {
    return prismaRestaurants.map((r) => toRestaurantResponse(r))
}

export function toRestaurantResponse(prismaRestaurant: Restaurant): RestaurantResponse{
    return {
        id: prismaRestaurant.id,
        name: prismaRestaurant.name,
        description: prismaRestaurant.description,
        isOpen: prismaRestaurant.is_open
    }
}