const mongoose = require("mongoose")

function dbconnection() {
    mongoose.connect("mongodb+srv://ylukhi59:55DI1UPTwufhn8vp@cluster0.6tisw.mongodb.net/").then(() => {

        console.log("Database connected successfully");
        
    }).catch((err)=> {
        console.log(err);
        
    })
    
}


module.exports = dbconnection
