const SubCategoryModule = require('../Modules/SubCategoty')


async function GetSubCategory(req,res) {
    const SubCategory = await SubCategoryModule.find()
    res.json({
        status: 200,
        message: "Category Fetch Successfully",
        data: SubCategory
    })
}

async function GetSingleSubCategory(req,res) {
    const {id} = req.params 
    const SubCategory = await SubCategoryModule.findById(id)
    res.json({
        status: 200,
        message: "Category Fetch Successfully",
        data: SubCategory
    })
}


async function AddSubCategory(req,res) {
    const payload = req.body
    const SubCategory = await SubCategoryModule.create(payload)
    res.json({
        status: 200,
        message: "SubCaategory Add Successfully",
        data: SubCategory
    })

    
}


module.exports = {GetSubCategory,GetSingleSubCategory,AddSubCategory}