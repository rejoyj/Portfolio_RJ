import Message from '../models/Message.js';
export async function createMessage(req,res){const {name,email,message}=req.body;if(!name||!email||!message)return res.status(400).json({message:'Please complete every field.'});await Message.create({name,email,message});res.status(201).json({message:'Message received.'})}
