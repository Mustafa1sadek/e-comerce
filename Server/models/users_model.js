
const mongoose = require('mongoose');
const roles = require("../utils/role") 
const validator = require('validator')

const schema = new mongoose.Schema({
    fullName:{
      type:String,
      required:true
    },
    email:{
      type:String,
      required: [true, "Email is required"],
      unique: true,
      validate: [validator.isEmail, "Email must be valid"]
    },
    password:{
      type:String,
      required:true
    },
    confirmPassword:{
      type:String,
      required:true
    },
    refreshToken:{
      type:String,
    },
    role:{
      type:String,
      enum:[roles.ADMIN , roles.USER , roles.MANGER],
      default:roles.USER
    }
})


module.exports = mongoose.model('users' , schema)