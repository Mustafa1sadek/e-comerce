const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const categorieRouter = require('./router/categorieRouter');
const userRouter = require('./router/usersRouter');
const productRouter = require('./router/productRouter');
const httpStatusText = require('./utils/httpStatusText');
const path = require('path')
const app = express();
const port = 3000;
const cookieParser = require('cookie-parser');
require('dotenv').config();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

const url = process.env.DB_URL;


app.use("/api/categories" , categorieRouter );
app.use("/api/users" , userRouter );
app.use("/api/products" , productRouter );
app.use('/uploads/products', express.static(path.join(__dirname, 'uploads/products')));


app.use((err , req , res , next)=>{
  res.status(err.statusCode || 500).json({status:err.statusText || httpStatusText.ERROR ,  message : err.message})
})


mongoose.connect(url);


app.listen(port, () => console.log(` Server running on port ${port}`));
