
const Joi = require("joi");

const productValidator = Joi.object({
  name: Joi.string().required(),
  price: Joi.number().required(),
  Category: Joi.string().required(),
  brand: Joi.string().required(),
  colors: Joi.array().items(Joi.string()).optional(),
  sku: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).optional(),

  // Description object
  description: Joi.object({
    stock: Joi.number().default(0),
    weight: Joi.string().optional(),
    folded: Joi.string().optional(),
    frame: Joi.string().optional(),
    size: Joi.string().optional(),
    material: Joi.string().optional(),
    discount: Joi.string().optional(),
    status: Joi.string()
      .valid("active", "out_of_stock", "discontinued")
      .default("active"),
  }).optional(),
  Description: Joi.string().optional(),

  // Photos - supports single or multiple uploads
  photos: Joi.alternatives().try(
    Joi.array().items(Joi.string().uri()),
    Joi.array().items(Joi.any()) // for raw uploaded files (like from multer)
  ).required(),
});

module.exports = productValidator;
