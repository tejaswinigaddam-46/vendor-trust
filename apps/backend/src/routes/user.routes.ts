import {Router} from 'express';
import {createUser, getAllUsers,getUserById,updateUser} from '../controllers/user.controller';


const userRouter = Router();

userRouter.post('/',createUser);
userRouter.get('/', getAllUsers);
userRouter.get('/:id', getUserById);
userRouter.patch('/:id',updateUser);

export default userRouter;

