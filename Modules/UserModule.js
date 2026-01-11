const mongoose = require('mongoose')


const usermodule = new mongoose.Schema({
    FirstName: {
        type: String,
        require: true,
    },
    LastName: {
        type: String,
    },
    Mobile: {
        type: String,
        require: true,
        unique: true,
    },
    Email: {
        type: String,
        require: true,
        unique: true
    },
    Password: {
        type: String,
        require: true,
    },   
},{timestamps: true})


module.exports = mongoose.model('UsersModule',usermodule)

