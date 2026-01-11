const mongoose  = require('mongoose') 



const SubcategorySchema = new mongoose.Schema({
    Name: {
        type: String,
        require: true,
        unique: true    
    },
    Category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    
},{timestamps: true})

module.exports = mongoose.model('SubCategory',SubcategorySchema) 
