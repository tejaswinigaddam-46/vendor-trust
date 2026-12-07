import {Response} from 'express';

interface ApiErrorDetail{
    field: string;
    message: string;
}

export const sendError = ( res: Response,
    status: number,
    code: string,
    message: string,
    errors: ApiErrorDetail[] = [])=>{
        return res.status(status).json({
            success: false,
            code,
            message,
            errors
        });
    };