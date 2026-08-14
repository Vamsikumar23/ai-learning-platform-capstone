import mongoose from 'mongoose';
const userSchema=new mongoose.Schema({name:{type:String,required:true},email:{type:String,unique:true,sparse:true},role:{type:String,enum:['admin','instructor','student'],default:'student'}},{timestamps:true});
const lectureSchema=new mongoose.Schema({title:String,description:String,videoUrl:String},{_id:true});
const courseSchema=new mongoose.Schema({title:{type:String,required:true},description:String,instructorId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},lectures:[lectureSchema],active:{type:Boolean,default:true}},{timestamps:true});
const enrollmentSchema=new mongoose.Schema({studentId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},courseId:{type:mongoose.Schema.Types.ObjectId,ref:'Course',required:true},completedLectures:[{type:mongoose.Schema.Types.ObjectId}],progressPercent:{type:Number,default:0},completedAt:Date,certificateUrl:String},{timestamps:true});
enrollmentSchema.index({studentId:1,courseId:1},{unique:true});
export const User=mongoose.model('User',userSchema); export const Course=mongoose.model('Course',courseSchema); export const Enrollment=mongoose.model('Enrollment',enrollmentSchema);
