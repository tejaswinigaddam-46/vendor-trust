import { Request, Response, NextFunction } from 'express';
import * as vendorService from '../services/vendor.service';
import { createVendorSchema,updateVendorSchema  } from '../validators/vendor.validator';
import {sendError} from '../utils/api-error';
import { formatZodErrors } from '../utils/validation-error';

export const createVendor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
	// safeParse output obj struct
	// {success:true, data:output}
	// {success:false, error:ZodError}
    const validation = createVendorSchema.safeParse(req.body);

    if (!validation.success) {
      return sendError(
                res,
                400,
                'VALIDATION_ERROR',
                'Request validation failed',
                formatZodErrors(validation.error)
            );
    }

    const vendor = await vendorService.createVendor(validation.data);

    return res.status(201).json({
      success: true,
      message: 'Vendor created successfully',
      data: vendor
    });

  } catch (error) {
    next(error);
  }
};

export const getAllVendors = async(req:Request, res:Response,
 next:NextFunction) =>{
try{

const page = Number(req.query.page??1);
const limit = Number(req.query.limt??10);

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

const result = await vendorService.getAllVendors(page,limit);

return res.status(200).json({
        success:true,
        message: 'Vendors retrieved successfully',
        data: result.vendors,
        pagination: result.pagination
    });
}
catch(error){
next(error);
}
};

export const getVendorById = async (req:Request, res:Response, next:NextFunction)=>{
    try{
       const id = Number(req.params.id);
        if(!Number.isInteger(id) || id <= 0){
            return sendError(
                res,
                400,
                'INVALID_VENDOR_ID',
                'Vendor ID must be a positive integer',
                [
                    {
                        field: 'id',
                        message: 'Invalid vendor ID'
                    }
                ]
            );
        }
    const vendor = await vendorService.getVendorById(id);
    if(!vendor){
        return sendError(
                res,
                404,
                'VENDOR_NOT_FOUND',
                'Vendor not found'
            );
    }
    
    return res.status(200).json({
        success:true,
        message: 'Vendor retrieved successfully',
        data: vendor
    }); 
    }
    catch(error){
        next(error);
    }
};

export const updateVendor = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return sendError(
                res,
                400,
                'INVALID_VENDOR_ID',
                'Vendor ID must be a positive integer',
                [
                    {
                        field: 'id',
                        message: 'Invalid vendor ID'
                    }
                ]
            );
        }

    const validatedData =  updateVendorSchema.safeParse(req.body);
    if(!validatedData.success){
        return sendError(
                res,
                400,
                'VALIDATION_ERROR',
                'Request validation failed',
                formatZodErrors(validatedData.error)
            );
    }
    const vendor = await vendorService.updateVendor(id,validatedData.data);
    if (!vendor) {
            return sendError(
                res,
                404,
                'VENDOR_NOT_FOUND',
                'Vendor not found'
            );
        }
        
    return res.status(200).json({
        success: true,
        message: 'Vendor updated successfully',
        data: vendor
    });
    }
    catch(error){
        next(error);
    }
    
};




