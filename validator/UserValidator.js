const joi = require('joi')
const usermodel = require('../Modules/UserModule');

const UserSchema = joi.object({
    FirstName: joi.string().required(),
    LastName: joi.string().allow("" , null),
    Mobile: joi.string().pattern(/^[0-9]{10}$/).required(),
    Email: joi.string().email().required(),
    Password: joi.string().required().min(8)

});


async function UserValidator(req , res , next) {
    const {error} = UserSchema.validate(req.body,{abortEarly: false})

    if(error){
        return res.status(400).json({
            error: error.details.map((err)=> ({
                [err.context.key]: err.message
            
            }))
        })
    }

    try {
        const ExistUser = await usermodel.findOne({
            $or: [
                {Email: req.body.Email},
                {Mobile: req.body.Mobile}
            ]
        })
        if(ExistUser){
            return res.status(409).json({message: "user already Register with same Email or Mobile"})
        }
        next()
    }
    catch(err){
        console.log("Error checking existing user",err);
        res.status(500).json({message: "Internal Server Error"})
        
    }    
}

module.exports = UserValidator


