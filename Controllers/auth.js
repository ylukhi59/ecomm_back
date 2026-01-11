const usermodel = require("../Modules/user")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

    async function registeruser(req,res){
        const payload = req.body
        const bcryptpassword = await bcrypt.hash(req.body.Password,10)
        const finaluser = usermodel.create({
            ...payload,
            Password: bcryptpassword
        })

        res.redirect("/AdminData")
    }


    

async function login(req,res) {
    const {Email,Password} = req.body
    const user = await usermodel.findOne({Email: Email}).lean()        
    if(!user) return res.status(404).json({message: "user not found"})
    const passmatch = await bcrypt.compare(Password, user.Password)
    if(!passmatch) return res.status(400).json({message: "invalid credential"})
        const token = jwt.sign({
            id: user._id,
            FirstName: user.FirstName,
            LastName: user.LastName,
            Email: user.Email,
            Role: user.Role
        },process.env.JWT_SECRET) 
        res.cookie("auth", token);
        // res.redirect("/register");
        res.json({
            status: 200,
            message: "User Login",
            token,
            data: user
        })
}




module.exports = {registeruser,login}
