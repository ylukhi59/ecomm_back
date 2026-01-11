const router = require('express').Router()
const { login } = require('../Controllers/auth')
const {Getuser, GetSingleUser, RegisterUser, EditUser, DeleteUser, LoginUser} = require('../Controllers/UserControllers')
const { tokenauth } = require('../Middleware/auth')
const UserValidator = require('../validator/UserValidator')

router.get("/",Getuser)

router.post('/RegisterUser',RegisterUser)

router.get("/:id",GetSingleUser)

router.patch('/:id',tokenauth,EditUser)

router.delete('/:id',DeleteUser)

router.post('/UserLogin',LoginUser)







module.exports = router


