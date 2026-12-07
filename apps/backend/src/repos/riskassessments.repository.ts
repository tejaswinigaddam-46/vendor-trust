import { CreateAssessmentInput, UpdateAssessmentInput} from '../validators/riskassessments.validator';
import {pool} from '../config/database';

export const createAssessment = async (input:CreateAssessmentInput )=>{
    const query = `INSERT INTO risk_assessments (vendor_id, security_score, financial_score, 
                    compliance_score, comments, assessed_by ) VALUES  ($1, $2, $3, $4, $5, $6) RETURING *`;
    const values = [
        input.vendorId,
        input.security_score??0,
        input.financial_score??0,
        input.compliance_score??0,
        input.comments ?? null,
        input.assessedBy
    ];
    const result = await pool.query(query,values);
    return result.rows[0];
};

export const updateAssessment = async(id:number, input: UpdateAssessmentInput)=>{
    const fields = Object.keys(input) as Array<keyof UpdateAssessmentInput>;
        const setClause = fields.map((field,index)=>`${field}=$${index+1}`).join(',');
        const values: (string | number | undefined)[] = fields.map((field)=>input[field]);
        values.push(id);
        const query = `UPDATE risk_assessments SET ${setClause} where id=$${values.length} RETURNING *;`;
        const result = await pool.query(query,values);
        return result.rows[0];
};

export const getAllAssessments = async(limit:number, offset:number)=>{
    const query = `SELECT * FROM risk_assessments ORDER BY assessed_at DESC LIMIT $1 OFFSET $2`;
    const result = await pool.query(query,[limit,offset]);
    return result.rows;
};

export const getAssessmentCount = async()=>{
    const query = `SELECT COUNT(*) FROM risk_assessments;`
    const result = await pool.query(query);
    return result.rows[0].count;
};

export const getAssessmentByVendorId = async(vendorId:number)=>{
    const query = `SELECT * FROM risk_assessments WHERE vendor_id = $1`;
    const result = await pool.query(query,[vendorId]);
    return result.rows[0];
};

