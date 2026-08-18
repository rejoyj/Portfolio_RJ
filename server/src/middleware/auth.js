import jwt from 'jsonwebtoken';import {config} from '../config.js';
export function requireAuth(req,res,next){const token=req.headers.authorization?.split(' ')[1];if(!token)return res.status(401).json({message:'Authentication required.'});try{req.admin=jwt.verify(token,config.jwtSecret);next()}catch{return res.status(401).json({message:'Your session has expired. Please sign in again.'})}}
export function optionalAuth(req,res,next){const token=req.headers.authorization?.split(' ')[1];if(token){try{req.admin=jwt.verify(token,config.jwtSecret)}catch{}}next()}
