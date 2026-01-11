const express = require('express');
const router = express.Router();


async function CategoryAndSubCategory(req,res,next) {
     if (req.body.category) req.body.Category = req.body.category;
    if (req.body.SubCategory) req.body.Subcategory = req.body.SubCategory;

    delete req.body.category;
    delete req.body.SubCategory;

    next();
    
}


function CategoryMiddleware(req,res,next) {
   
}

module.exports = {CategoryAndSubCategory}