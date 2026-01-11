const { register, registeruser, login } = require("../Controllers/auth");
const user = require('../Modules/user')
const registerMiddleware = require('../validator/auth')
const router = require('express').Router()






router.post("/register",registerMiddleware,registeruser)

router.post("/login",login)




module.exports = router
