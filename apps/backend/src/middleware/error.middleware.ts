import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/api-error';

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(err);

    return sendError(
        res,
        500,
        'INTERNAL_SERVER_ERROR',
        'Something went wrong. Please try again later.'
    );
};