import mongoose from 'mongoose';
import slugify from 'slugify';
const postSchema=new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:120},slug:{type:String,unique:true,index:true},category:{type:String,required:true,trim:true,maxlength:40},excerpt:{type:String,required:true,maxlength:320},content:{type:String,required:true,maxlength:15000},readTime:{type:Number,default:4,min:1,max:60},published:{type:Boolean,default:true},publishedAt:{type:Date,default:Date.now}},{timestamps:true});
postSchema.pre('validate',function(next){if(this.isModified('title'))this.slug=slugify(this.title,{lower:true,strict:true,trim:true});next()});
export default mongoose.model('Post',postSchema);
