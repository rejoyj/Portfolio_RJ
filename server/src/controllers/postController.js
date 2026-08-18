import Post from '../models/Post.js';
export async function getPosts(req,res){const filter=req.admin?{}:{published:true};res.json(await Post.find(filter).sort({publishedAt:-1}).lean())}
export async function getPost(req,res){const post=await Post.findOne({slug:req.params.slug,published:true}).lean();if(!post)return res.status(404).json({message:'Post not found.'});res.json(post)}
export async function createPost(req,res){const post=await Post.create(req.body);res.status(201).json(post)}
export async function updatePost(req,res){const post=await Post.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!post)return res.status(404).json({message:'Post not found.'});res.json(post)}
export async function deletePost(req,res){const post=await Post.findByIdAndDelete(req.params.id);if(!post)return res.status(404).json({message:'Post not found.'});res.status(204).send()}
