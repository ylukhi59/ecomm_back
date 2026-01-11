const { getuser, adduser, getsingleuser, edituser, deleteuser } = require('../Controllers/user')
const { AdminTokenAuth, AdminValidator } = require('../Middleware/auth')
const user = require('../Modules/user')
const usermodel = require('../Modules/user')
const router = require("express").Router()


router.get("/",getuser)

router.get("/:id",getsingleuser)

router.post("/",adduser)

router.patch("/:id",AdminTokenAuth,edituser)

router.delete("/:id",deleteuser)




module.exports = router


