
const express = require("express")
const router = express.Router()
const AppError = require("../utils/appError")
const httpStatusText = require('../utils/httpStatusText')
const usersController = require("../controller/usersController")


router.route('/')
.get(usersController.getAllUsers) 

router.route('/dataOfUser')
.get(usersController.getUser)

router.route('/refreshToken')
.get(usersController.refreshAccessToken)


router.route('/register')
.post(usersController.register)


router.route('/login')
.post(usersController.login)


module.exports = router;
