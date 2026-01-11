const usermodel = require('../Modules/UserModule')
const bcrypt = require('bcryptjs') 
const jwt = require('jsonwebtoken')

async function Getuser(req,res) {
    const user = await usermodel.find()

    res.json({
        status: 200,
        message: "User fetch successfully",
        data: user
    })
    
}

async function GetSingleUser(req,res) {
    const {id} = req.params
    const userData = await usermodel.findById(id)   
    res.json({
        status: 200,
        message: "user fetch successfully",
        data: userData
    })    
}   

async function RegisterUser(req,res) {
    const payload = req.body
    const bcryptpassword =  await bcrypt.hash(req.body.Password,10)
    const userData = await usermodel.create({
        ...payload,
        Password: bcryptpassword
    })
    res.redirect("/Users")
    
}


// async function EditUser(req,res) {
//     const {id} = req.params
//     const payload = req.body
//     const userData = await usermodel.findByIdAndUpdate(id,payload,{new: true})

//     res.json({
//         status: 200,
//         message: "User edit successfully",
//         data: userData    
//     })    
// }


async function EditUser(req, res) {
  const { id } = req.params;

  try {
    const UpdatedUser = await usermodel.findByIdAndUpdate(
      id,
      {
        $set: {
          FirstName: req.body.FirstName,
          LastName: req.body.LastName,
          Mobile: req.body.Mobile,
          Email: req.body.Email,
        }
      },
      { new: true } // returns the updated document
    );

    if (!UpdatedUser) {
      return res.status(404).json({
        status: 404,
        message: "User Not Found"
      });
    }

    return res.status(200).json({
      status: 200,
      message: "User edited successfully",
      data: UpdatedUser
    });

  } catch (error) {
    console.error("EditUser Error:", error);
    return res.status(500).json({
      status: 500,
      message: "Server Error",
      error: error.message
    });
  }
}   

async function  DeleteUser(req,res) {
    const {id} = req.params
    const userData = await usermodel.findByIdAndDelete(id)
        res.json({
        status: 200,
        message: "User deleted successfully",
        data: userData
    })
    
}

async function LoginUser(req,res) {
    const {Email,Password} = req.body
    const user = await usermodel.findOne({Email: Email}).lean()        
    if(!user) return res.status(404).json({message: "user not found"})
        

    const passmatch = await bcrypt.compare(Password, user.Password)


    if(!passmatch) return res.status(400).json({message: "invalid credential"})
        const token = jwt.sign({
            id: user._id,
            Email: user.Email
        },process.env.JWT_SECRET) 
        res.cookie("UserAuth", token);
        // res.redirect("/RegisterUser");
        res.json({
            message: "Login successfully",
            status: 200,
            token,
            user: {
                Id: user._id,
                FirstName: user.FirstName,
                LastName: user.LastName,
                Email: user.Email,
                 
            }
        })
}



module.exports = {Getuser, GetSingleUser,RegisterUser,EditUser,DeleteUser,LoginUser}
    