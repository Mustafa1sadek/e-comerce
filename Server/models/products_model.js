
const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    title:{
      type:String,
      required:true,
    },
    price:{
      type:Number,
      required:true
    },
    quantity:{
      type:Number,
      required:true
    },
    description:{
      type:String,
      required:true
    },
    categorie:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'categories',
      required:true
    }
    ,
    avatar:{
      type:String,
      default:"profile.jpg"
    }
})


module.exports = mongoose.model('products' , schema)