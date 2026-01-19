import { RequestHandler } from "express";
import { Request, Response } from "express";
import { createUserSchema } from "../validators/user.validator";
import * as userService from "../services/user.service";
export const createUser: RequestHandler = async (
    req: Request,
    res: Response,
) => {
    const data = createUserSchema.parse(req.body);
    const user = await userService.createUser(data);

    res.status(201).json({
        error: null,
        message: "User created successfully",
        user: user,
    });
};
