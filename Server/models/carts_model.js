
const mongoose = require('mongoose')

const schema = {
  products:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'products',
        required:true
  },
  user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required:true
  }
}

module.exports = mongoose.model('carts' , schema)


