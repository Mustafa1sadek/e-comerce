const AppError = require("../utils/appError");
const httpStatusText = require("../utils/httpStatusText")
const jwt = require('jsonwebtoken')




module.exports = (req, res , next)=>{
  const auth = req.headers['Authorization'] || req.headers['authorization'];
  
  if (!auth) {
    const error = new AppError("Token not provided",  httpStatusText.FAIL , 401)
    return next(error)
  }

  const token = auth.split(" ")[1];
  return jwt.verify(token , process.env.JWT_ACCESS_KEY)

  



}