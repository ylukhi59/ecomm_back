const { string } = require("joi");
const mongoose = require("mongoose");



const userSchema = new mongoose.Schema({
    FirstName: {
        type: String,
    },
    LastName: {
        type: String,
        
    },
    Mobile: {
        type: String,
        require: true,
        length: 10,
        unique: true,
    },
    Role: {
        type: String,
        require: true   
    },                                                                                                                                              
    Email: {
        type: String,
        require: true,
        unique  : true
    },
    Password: {
        type: String,
        require: true,
    }
},{timestamps: true})



module.exports =  mongoose.model("user", userSchema)