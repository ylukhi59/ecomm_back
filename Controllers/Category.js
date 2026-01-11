const CategoryModule = require('../Modules/Category')



async function GetCategory(req,res) {
    const CategoryData = await CategoryModule.find()
    res.json({
        status: 200,
        message: "Category fetch successfully",
        data: CategoryData
    })
}

async function AddCategory(req,res) {
    const payload = req.body
    const CategoryData = await CategoryModule.create(payload) 
    res.json({
        status: 200,
        message: "Category add successfully",
        data: CategoryData
    })
}


async function GetSingleCategory(Req,res) {
    const {id} = req.params
    const CategoryData = await CategoryModule.findById(id)
    res.json({
        status: 200,
        message: "Category found Successfully",
        data: CategoryData
    })
}



module.exports = {GetCategory,GetSingleCategory,AddCategory}