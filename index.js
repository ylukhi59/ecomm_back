const express = require("express") 
const userRouter = require('./Routes/user')
const authrouter = require("./Routes/auth")
const UserRoutes = require('./Routes/UserRoutes')
const ProductRouter = require('./Routes/Product')
const CategoryRouter = require('./Routes/Category')
const SubCategoryRouter = require('./Routes/SubCategory')
const OrderRouter = require('./Routes/Order')
const PaymentRouter = require('./Routes/Payment')
const usermodel = require('./Modules/user') 
const dbconnection = require('./Configs/db')
const cookiePaser = require("cookie-parser")
const fileUpload = require('express-fileupload')
const app = express()
const {auth,AdminMiddleware} = require("./Middleware/auth")
const cors = require('cors')
require('dotenv').config();  // <-- This must be at the top


app.use(cookiePaser())
app.use(express.json())
app.use(cors(
    {
        origin: "http://localhost:3000",
        credentials: true,
    }
))
app.use(express.urlencoded({extended: false}))
app.set("view engine","ejs")

dbconnection()
// app.use(fileUpload({
//     useTempFiles: true
// }))
app.use('/uploads',express.static('uploads'))
app.use('/Users',UserRoutes)
app.use("/user",userRouter)
app.use("/auth",authrouter)
app.use("/Product",ProductRouter)
app.use("/Category",CategoryRouter)
app.use('/SubCategory',SubCategoryRouter)
app.use('/Order',OrderRouter)
app.use('/Payment',PaymentRouter)



app.use('/AdminData',auth,async (req,res)=> {
    const user = await usermodel.find()
    res.render("AdminData",{user})
})


app.get("/login",(req,res)=>{   
    res.render("login")
})


app.get('/Addorders',(req,res)=> {
    res.render('Order')
})

app.get("/UserLogin",(req,res)=>{
    res.render("UserLogin")
})


app.get('/AddProduct', (req,res)=> {
    res.render('AddProduct')
})

app.get("/register",auth,AdminMiddleware,(req,res)=> {
    res.render("Register")
})



app.get("/RegisterUser",(req,res)=> {
    res.render("UserRegister")
})

  
app.listen(8000,()=> {
    console.log("Server is running");
})