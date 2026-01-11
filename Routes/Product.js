const router = require('express').Router();
const { AddProductWithPhotos, GetProduct, GetSingleProduct } = require('../Controllers/Product');
const upload = require('../Middleware/Multer');
const { CategoryAndSubCategory } = require('../Middleware/CategoryAndSubCategoryChange');
const ProductSchemaMiddleware = require('../Middleware/ProductMiddleware');

// GET all products
router.get('/', GetProduct);

router.get('/:id', GetSingleProduct);

// POST product with multiple images
router.post(
  '/AddProduct',
  upload.fields([
    { name: 'Photo', maxCount: 5 },
    { name: 'hoverImage', maxCount: 1 }
  ]),
  CategoryAndSubCategory,
  AddProductWithPhotos,
  ProductSchemaMiddleware
);

module.exports = router;

