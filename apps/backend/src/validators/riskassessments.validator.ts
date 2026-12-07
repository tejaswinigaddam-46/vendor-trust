import {z} from 'zod';

export const createAssessmentSchema = z.object({
    comments: z.string().trim().max(2000, 'Comments cannot exceed 2000 characters').optional(),
    security_score : z.number().int().min(0).max(100).optional(),
    financial_score :z.number().int().min(0).max(100).optional(),
    compliance_score: z.number().int().min(0).max(100).optional(),
}).strict();

export type CreateAssessmentInput = z.infer<typeof createAssessmentSchema> & {
    vendorId: number;
    assessedBy: number;
};

export const updateAssessmentSchema = createAssessmentSchema.partial().refine(
    (data)=>Object.keys(data).length>0,'Atleast one field is required');

export type UpdateAssessmentInput = z.infer<typeof updateAssessmentSchema> & {
    vendorId: number;
    assessedBy: number;
};;