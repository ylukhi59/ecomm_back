const { GetCategory, GetSingleCategory, AddCategory } = require('../Controllers/Category')

const router  = require('express').Router()



router.get('/',GetCategory)

router.get('/:id',GetSingleCategory)

router.post('/',AddCategory)


module.exports = router