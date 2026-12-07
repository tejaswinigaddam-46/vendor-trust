import {z} from 'zod';

export const createUserSchema = z.object({
    name : z.string().min(2).max(100),
    email : z.email().min(2).max(255),
    password_hash : z.string().min(8),
    role: z.enum(['ADMIN', 'REVIEWER'])
});

export type createUserInput = z.infer<typeof createUserSchema>;

export const updateUserSchema = z.object({
    name : z.string().min(2).max(100),
    password_hash : z.string().min(8),
    role: z.enum(['ADMIN', 'REVIEWER'])
}).partial().strict().refine((data)=> Object.keys(data).length>0,
                     'At least one field must be provided');

export type updateUserInput = z.infer<typeof updateUserSchema>;