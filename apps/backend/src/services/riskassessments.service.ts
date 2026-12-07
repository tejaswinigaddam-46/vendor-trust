import { CreateAssessmentInput, UpdateAssessmentInput} from '../validators/riskassessments.validator';
import * as riskassessmentRepository from '../repos/riskassessments.repository';

export const createAssessment = async(input:CreateAssessmentInput)=>{
    const assessment = await riskassessmentRepository.createAssessment(input);
        return assessment;
};

export const updateAssessment = async(id:number, input:UpdateAssessmentInput)=>{
    const assessment = await riskassessmentRepository.updateAssessment(id, input);
    return assessment;
};

export const getAllAssessments = async(page:number, limit:number)=>{
    const offset = (page-1)*limit;
    const [assessment,total] = await Promise.all([
        riskassessmentRepository.getAllAssessments(limit,offset),
        riskassessmentRepository.getAssessmentCount(),
    ]);
    return {
        assessment,
        pagination : {
            page,
            limit,
            total,
            totalPage: Math.ceil(total/limit)
        }
    };
};

export const getAssessmentByVendorId = async (vendorId:number)=>{
    const assessment = await riskassessmentRepository.getAssessmentByVendorId(vendorId);
    return assessment;
};

