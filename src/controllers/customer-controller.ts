import { Request, Response, NextFunction } from "express";
import { CustomerService } from "../services/customer-service";
import { CustomerCreateRequest, CustomerUpdateRequest } from "../models/customer-model";

export class CustomerController {
    // Get All
    static async getAllCustomers(req: Request, res: Response, next: NextFunction) {
        try {
            const response = await CustomerService.getAllCustomers();
            res.status(200).json({
                data: response,
            });
        } catch (error) {
            next(error);
        }
    }

    // Get by ID
    static async getCustomerById(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = Number(req.params.id);
            const response = await CustomerService.getCustomerById(customerId);
            res.status(200).json({
                data: response,
            });
        } catch (error) {
            next(error);
        }
    }

    // Create
    static async createCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const reqData = req.body as CustomerCreateRequest;
            const response = await CustomerService.createCustomer(reqData);

            res.status(200).json({
                message: response,
            });
        } catch (error) {
            next(error);
        }
    }

    // Update
    static async updateCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = Number(req.params.id);
            const reqData = req.body as CustomerUpdateRequest;
            const response = await CustomerService.updateCustomer(customerId, reqData);
            res.status(200).json({
                message: response,
            });
        } catch (error) {
            next(error);
        }
    }

    // Delete
    static async deleteCustomer(req: Request, res: Response, next: NextFunction) {
        try {
            const customerId = Number(req.params.id);
            const response = await CustomerService.deleteCustomer(customerId);
            res.status(200).json({
                message: response,
            });
        } catch (error) {
            next(error);
        }
    }
}
