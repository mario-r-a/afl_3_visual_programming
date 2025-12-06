import { Customer } from "../../generated/prisma/client"
import { ResponseError } from "../error/response-error"
import {
  CustomerResponse,
  CustomerCreateRequest,
  CustomerUpdateRequest,
  toCustomerResponse,
  toCustomerResponseList,
} from "../models/customer-model"
import { prismaClient } from "../utils/database-util"
import { CustomerValidation } from "../validations/customer-validation"
import { Validation } from "../validations/validation"

export class CustomerService {
  static async getAllCustomers(): Promise<CustomerResponse[]> {
    const customers = await prismaClient.customer.findMany()
    return toCustomerResponseList(customers)
  }

  static async getCustomerById(id: number): Promise<CustomerResponse> {
    const customer = await this.checkCustomerExists(id)
    return toCustomerResponse(customer)
  }

  // Function untuk cek di create sama update
  static async checkCustomerExists(id: number): Promise<Customer> {
    const customer = await prismaClient.customer.findUnique({
      where: { id },
    })
    if (!customer) {
      throw new ResponseError(404, "Customer not found!")
    }
    return customer
  }

  static async createCustomer(reqData: CustomerCreateRequest): Promise<string> {
    const validated = Validation.validate(CustomerValidation.CREATE, reqData)
    await prismaClient.customer.create({
      data: {
        name: validated.name,
        phone: validated.phone,
      },
    })
    return "Customer has been created successfully"
  }

  static async updateCustomer(id: number, reqData: Partial<CustomerUpdateRequest>): Promise<string> {
    if (!reqData.name && !reqData.phone) {
      throw new ResponseError(400, "No fields to update")
    }

    // Pemanggilan cek dulu apakah customer udah ada (pakai function yang di atas tadi)
    await this.checkCustomerExists(id)
    await prismaClient.customer.update({
      where: { id },
      data: {
        ...(reqData.name !== undefined ? { name: reqData.name } : {}),
        ...(reqData.phone !== undefined ? { phone: reqData.phone } : {}),
      },
    })
    return "Customer has been updated successfully"
  }

  static async deleteCustomer(id: number): Promise<string> {
    await this.checkCustomerExists(id)
    await prismaClient.customer.delete({
      where: { id },
    })
    return "Customer has been deleted successfully"
  }
}