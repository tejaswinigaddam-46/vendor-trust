import {Router} from 'express';
import {createAssessment, getAllAssessments,getAssessmentByVendorId,updateAssessment} from '../controllers/riskassessment.controller';


const assessmentRouter = Router();

assessmentRouter.post('/',createAssessment);
assessmentRouter.get('/', getAllAssessments);
assessmentRouter.get('/:id', getAssessmentByVendorId);
assessmentRouter.patch('/:id',updateAssessment);

export default assessmentRouter;

