const usermodel = require('../Modules/user')

async function getuser(req,res) {
    const user = await usermodel.find()
    res.json({
        status: 200,
        message: "user fetch successfully",
        data: user
    })
}


async function adduser(req,res) {
     
    const payload = req.body
    const userData = await usermodel.create(payload)
    res.json({
        status: 200,
    message: "user add successfully",
        data: userData
    })

}



async function getsingleuser(req,res){

    const {id} = req.params
    const userData = await usermodel.findById(id)
    res.json({
        status: 200,
        message: "user found successfully",
        data: userData
    })

}

// async function edituser(req,res){
//     const {id} = req.params
// //     const payload = req.body
// //     const userData = await usermodel.findByIdAndUpdate(id,payload,{new : true})
    
// //     res.json({
// //         status: 200,
// //         message: "user edit successfully",
// //         data: userData
// // })

// try{
//     const UpdatedUser = usermodel.findByIdAndUpdate(
//         id,
//         {
//         $set: {
//             FirstName: req.body.FirstName,
//             LastName: req.body.LastName,
//             Mobile: req.body.Mobile,
//             Email: req.body.Email
//         }

//     }
// ,{new: true})
// if(!UpdatedUser){
//     return res.status(200).json({
//           status: 200,
//           message: "User not found",

//     })
// }
// return res.status(200).json({
//     status: 200,
//     message: "User edited successfully",
//     data: UpdatedUser
// })
// }
// catch (err) {
//     console.log("Edituser Error: ",err);
//     return res.status(500).json({
//         status: 500,
//         message: "server Error",
//         error: err.message
//     })
    
    
// }
// }

async function edituser(req, res) {
  const { id } = req.params;

  try {
    const UpdatedUser = await usermodel.findByIdAndUpdate(
      id,
      {
        $set: {
          FirstName: req.body.FirstName,
          LastName: req.body.LastName,
          Mobile: req.body.Mobile,
          Email: req.body.Email
        }
      },
      { new: true }
    );

    if (!UpdatedUser) {
      return res.status(404).json({
        status: 404,
        message: "User not found",
      });
    }

    return res.status(200).json({
      status: 200,
      message: "User edited successfully",
      data: UpdatedUser
    });
  } catch (err) {
    console.log("Edituser Error: ", err);
    return res.status(500).json({
      status: 500,
      message: "server Error",
      error: err.message
    });
  }
}




async function deleteuser(req,res) {
    const {id} = req.params
    const userData = await  usermodel.findByIdAndDelete(id).lean()
    res.json({
        status: 200,
        message: "user deleted successfully",
        data: userData
    })
    
}




module.exports = {getuser,getsingleuser,adduser,edituser,deleteuser}