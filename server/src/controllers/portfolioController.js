import Content from '../models/Content.js';import Post from '../models/Post.js';
export async function getPortfolio(req,res){const entries=await Content.find().lean();const content=Object.fromEntries(entries.map(x=>[x.key,x.data]));const posts=await Post.find({published:true}).sort({publishedAt:-1}).limit(3).lean();res.json({...content,posts})}
