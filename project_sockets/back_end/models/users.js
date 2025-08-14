import mongoose from "mongoose";


const userschema = new mongoose.Schema(
    {
    email:{type:String},
    password:{type:String},
    role:{type:String}

    }
)

const usermodel = mongoose.model('users',userschema)

export default  usermodel;
