import * as userRepository from '../repos/user.repository';
import {createUserInput,updateUserInput} from '../validators/user.validator';

export const createUser = async(input:createUserInput)=>{
    const user = await userRepository.createUser(input);
    return user;
};

export const getAllUsers = async(page:number, limit:number)=>{
    const offset = (page-1)*limit;
    const [user,total] = await Promise.all([
        userRepository.getAllUsers(limit,offset),
        userRepository.getUserCount(),
    ]);
    return {
        user,
        pagination : {
            page,
		    limit,
		    total,
		    totalPage: Math.ceil(total/limit)
		}
    };
};

export const getUserById = async (id:number)=>{
    const user = await userRepository.getUserById(id);
    return user;
};

export const updateUser = async(id:number, input:updateUserInput)=>{
    const user = await userRepository.updateUser(id, input);
    return user;
};

