

const jwt = require('jsonwebtoken')


const generateAccessToken = (payload)=>{
  const accessToken = jwt.sign(payload , process.env.JWT_ACCESS_KEY , {expiresIn:'1m'})
  return accessToken
}

const generateRefreshToken = (payload)=>{
  const refreshToken = jwt.sign(payload , process.env.JWT_REFRESH_KEY , {expiresIn:'200d'})
  return refreshToken
}



module.exports ={
  generateAccessToken, 
  generateRefreshToken
  
}
