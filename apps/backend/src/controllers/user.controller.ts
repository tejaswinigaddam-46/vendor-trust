import * as userService from '../services/user.service';
import {createUserSchema,updateUserSchema} from '../validators/user.validator';
import {Request, Response, NextFunction} from 'express';
import {sendError} from '../utils/api-error';
import { formatZodErrors } from '../utils/validation-error';


export const createUser = async (req:Request, res:Response, next:NextFunction) =>{
try{
    const validation = createUserSchema.safeParse(req.body);
    if (!validation.success) {
          return sendError(
                    res,
                    400,
                    'VALIDATION_ERROR',
                    'Request validation failed',
                    formatZodErrors(validation.error)
                );
        }
    const user = await userService.createUser(validation.data);
    return res.status(201).json({
        success:true,
        message: 'User created successfully',
        data: user
    });
}
catch(error){
    next(error);
}
};

export const updateUser = async(req:Request, res:Response, next:NextFunction) =>{
try{
    const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return sendError(
                res,
                400,
                'INVALID_USER_ID',
                'User ID must be a positive integer',
                [
                    {
                        field: 'id',
                        message: 'Invalid user ID'
                    }
                ]
            );
        }


    const validatedData = updateUserSchema.safeParse(req.body);
    if(!validatedData.success){
         return sendError(
                res,
                400,
                'VALIDATION_ERROR',
                'Request validation failed',
                formatZodErrors(validatedData.error)
            );
    }
    const user = await userService.updateUser(id, validatedData.data);
    if (!user) {
            return sendError(
                res,
                404,
                'USER_NOT_FOUND',
                'User not found'
            );
        }
    return res.status(201).json({
        success:true,
        message: 'User updated successfully',
        data: user
    });
}
catch(error){
    next(error);
}
};

export const getAllUsers = async(req:Request, res:Response, next:NextFunction) =>{
try{
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if(!Number.isInteger(page) || page<1){
    return sendError(
                res,
                400,
                'INVALID_PAGINATION',
                'Invalid pagination parameters',
                [
                    {
                        field: 'page',
                        message: 'Page must be a positive integer'
                    }
                ]
            );
    }
    if(!Number.isInteger(limit) || limit<1 || limit > 100){
    return sendError(
                res,
                400,
                'INVALID_PAGINATION',
                'Invalid pagination parameters',
                [
                    {
                        field: 'limit',
                        message: 'Limit must be an integer between 1 and 100'
                    }
                ]
            );
    }

    const result = await userService.getAllUsers(page, limit);
    return res.status(201).json({
        success:true,
        message: 'Users retrieved successfully',
        data: result.user,
        pagination: result.pagination,
    });
}
catch(error){
    next(error);
}
};

export const getUserById = async(req:Request, res:Response, next:NextFunction) =>{
try{
    const id = Number(req.params.id);
        if(!Number.isInteger(id) || id <= 0){
            return sendError(
                res,
                400,
                'INVALID_USER_ID',
                'User ID must be a positive integer',
                [
                    {
                        field: 'id',
                        message: 'Invalid User ID'
                    }
                ]
            );
        }
    const user = await userService.getUserById(id);
        if(!user){
            return sendError(
                    res,
                    404,
                    'USER_NOT_FOUND',
                    'User not found'
                );
        }
        
        return res.status(200).json({
        success:true,
        message: 'User retrieved successfully',
        data: user
    }); 
    }
    catch(error){
        next(error);
    }
};
