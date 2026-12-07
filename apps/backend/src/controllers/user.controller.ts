import * as userService from '../services/user.service';
import {createUserSchema,updateUserSchema} from '../validators/user.validator';
import {Request, Response, NextFunction} from 'express';


export const createUser = async (req:Request, res:Response, next:NextFunction) =>{
try{
    const validatedData = createUserSchema.safeParse(req.body);
    if(!validatedData.success){
        return res.status(400).json({
            success: false,
            message: "Invalid input data"
        });
    }
    const user = await userService.createUser(validatedData.data);
    return res.status(201).json({
        success:true,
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
    if(!Number.isInteger(id) || id<0){
        return res.status(400).json({
            success: false,
            message: "Invalid vendor Id"
        });
    }

    const validatedData = updateUserSchema.safeParse(req.body);
    if(!validatedData.success){
        return res.status(400).json({
            success: false,
            message: "Invalid input data"
        });
    }
    const user = await userService.updateUser(id, validatedData.data);
    return res.status(201).json({
        success:true,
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

    if(!Number.isInteger(page)|| !Number.isInteger(limit)){
        return res.status(400).json({
            success: false,
            message: "Invalid query data"
        });
    }

    const result = await userService.getAllUsers(page, limit);
    return res.status(201).json({
        success:true,
        data: result.user,
    });
}
catch(error){
    next(error);
}
};

export const getUserById = async(req:Request, res:Response, next:NextFunction) =>{
try{

}
catch(error){
    next(error);
}
};