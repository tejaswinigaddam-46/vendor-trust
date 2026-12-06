import {createUserInput,updateUserInput } from '../validators/user.validator';
import {pool} from '../config/database';
CREATE TABLE users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL
        CHECK (role IN ('ADMIN', 'REVIEWER')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

export const createUser = async(input:createUserInput)=>{
    const query = `INSERT INTO users (name,email,password_hash, role) 
                 VALUES ($1,$2,$3,$4) RETURNING *;`;
    const values = [input.name,input.email, input.password_hash, input.role];
    const result = await pool.query(query,values);
    return result.rows[0];
};

export const updateUser = async(id:number,input:udpateUserInput)=>{
    const fields = Object.keys(input) as Array<keyof udpateUserInput>;
    const setClause = fields.map((field,index)=>`${field}=$${index+1}`).join(',');
    const values = fields.map((field)=>input[field]);
    values.push(id);
    const query = `UPDATE users SET ${setClause} where id=$${values.length} RETURNING *;`;
    const result = await pool.query(query,values);
    return result.rows[0];
};

export const getAllUsers = async(limit:number, offset:number)=>{
    const query = `SELECT * FROM users ORDER BY created_at DESC LIMIT $1 OFFSET $2`;
    const result = await pool.query(query,[limit,offset]);
    return result.rows;
};

export const getUserCount = async()=>{
    const query = `SELECT COUNT(*) FROM users;`
    const result = await pool.query(query);
    return result.rows[0].count;
};

export const getUsersById = async(id:number)=>{
    const query = `SELECT * FROM users WHERE id = $1`;
    const result = await pool.query(query,[id]);
    return result.rows[0];
};