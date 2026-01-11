const { GetSubCategory, GetSingleSubCategory, AddSubCategory } = require('../Controllers/SubCategory')

    const router = require('express').Router()

    router.get('/',GetSubCategory)

    router.get('/:id',GetSingleSubCategory)
    
    router.post('/AddSubCategory',AddSubCategory)




    module.exports = router
 
    