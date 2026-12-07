import {Request, Response, NextFunction} from 'express';
import {createAssessmentSchema, CreateAssessmentInput, updateAssessmentSchema, UpdateAssessmentInput} from '../validators/riskassessments.validator';
import {sendError} from '../utils/api-error';
import { formatZodErrors } from '../utils/validation-error';
import  * as riskassessmentService from '../services/riskassessments.service';

export const createAssessment = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const validation = createAssessmentSchema.safeParse(req.body);
        if(!validation.success){
            return sendError(
                res,
                400,
                'VALIDATION_ERROR',
                'Request validation failed',
                formatZodErrors(validation.error)
            );
        }
        const vendorId = Number(req.params.vendorId);
        const assessedBy = 0;//req.Assessement.id;
        if (!Number.isInteger(vendorId) || vendorId <= 0) {
            return sendError(
                res,
                400,
                'INVALID_VENDOR_ID',
                'Vendor ID must be a positive integer'
            );
        }
        const input: CreateAssessmentInput = {
            ...validation.data,
            vendorId,
            assessedBy
        };
        const assessment = riskassessmentService.createAssessment(input);
        
        return res.status(200).json({
            success: true,
            message: 'Risk Assessment created successfully',
            data: assessment
        });
    }
    catch(error){
        next(error);
    }
};

export const updateAssessment = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return sendError(
                res,
                400,
                'INVALID_ASSESSMENT_ID',
                'Assessment ID must be a positive integer',
                [
                    {
                        field: 'id',
                        message: 'Invalid assessment ID'
                    }
                ]
            );
        }
        const validatedData = updateAssessmentSchema.safeParse(req.body);
            if(!validatedData.success){
                 return sendError(
                        res,
                        400,
                        'VALIDATION_ERROR',
                        'Request validation failed',
                        formatZodErrors(validatedData.error)
                    );
            }
            const vendorId = Number(req.params.vendorId);
        const assessedBy = 0;//req.Assessement.id;
        if (!Number.isInteger(vendorId) || vendorId <= 0) {
            return sendError(
                res,
                400,
                'INVALID_VENDOR_ID',
                'Vendor ID must be a positive integer'
            );
        }
            const input: UpdateAssessmentInput = {
            ...validatedData.data,
            vendorId,
            assessedBy
            };
            const assessment = await riskassessmentService.updateAssessment(id, input);
            if (!assessment) {
                    return sendError(
                        res,
                        404,
                        'ASSESSMENT_NOT_FOUND',
                        'Assessment not found'
                    );
                }
            return res.status(201).json({
                success:true,
                message: 'Assessment updated successfully',
                data: assessment
            });
    }
    catch(error){
        next(error);
    }
};

export const getAllAssessments = async(req:Request, res:Response, next:NextFunction)=>{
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
    
        const result = await riskassessmentService.getAllAssessments(page, limit);
        return res.status(201).json({
            success:true,
            message: 'Assessments retrieved successfully',
            data: result.assessment,
            pagination: result.pagination,
        });
    }
    catch(error){
        next(error);
    }
};

export const getAssessmentByVendorId = async(req:Request, res:Response, next:NextFunction)=>{
    try{
        const vendorId = Number(req.params.vendorId);
        if(!Number.isInteger(vendorId) || vendorId <= 0){
                    return sendError(
                        res,
                        400,
                        'INVALID_ASSESSMENT_ID',
                        'Assessment ID must be a positive integer',
                        [
                            {
                                field: 'id',
                                message: 'Invalid Assessment ID'
                            }
                        ]
                    );
                }
            const assessment = await riskassessmentService.getAssessmentByVendorId(vendorId);
                if(!assessment){
                    return sendError(
                            res,
                            404,
                            'ASSESSMENT_NOT_FOUND',
                            'Assessment not found'
                        );
                }
                
                return res.status(200).json({
                success:true,
                message: 'Assessment retrieved successfully',
                data: assessment
            }); 
    }
    catch(error){
        next(error);
    }
};