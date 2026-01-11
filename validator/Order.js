
// const joi = require("joi");
// const  mongoose = require("mongoose")
// const Ordervalidator = joi.object({
//     user: joi.string().id().required(),
//     ContactEmail: joi.string().email().required(),
//     Address: {
//         House: joi.string().required(),
//         Appartment: joi.string().required(),
//         Area: joi.string().required(), 
//         landmark: joi.string().required(),   
//         City: joi.string().required(),
//         PostalCode: joi.string().required(),
//         Country: joi.string().required()
//     },
//     products: joi.array().items(joi.string().id()),
//     totalAmount: joi.number().required(),
//     status: joi.string().valid("pending", "Ready to Ship", "shipped", "delivered").default("pending"),
//     createdAt: joi.date().default(Date.now),
//     paymentId: joi.string().id().required() 
// })

// module.exports = Ordervalidator;


const Joi = require("joi");

const OrderValidator = Joi.object({
  ContactEmail: Joi.string().email().required(),

  Address: Joi.object({
    House: Joi.string().required(),
    Appartment: Joi.string().required(),
    Area: Joi.string().required(),
    landmark: Joi.string().required(),
    City: Joi.string().required(),
    PostalCode: Joi.string().required(),
    Country: Joi.string().required()
  }).required(),

  products: Joi.array()
    .items(Joi.string().hex().length(24))
    .required(),

  totalAmount: Joi.number().required(),

  status: Joi.string()
    .valid("pending", "Ready to Ship", "shipped", "delivered")
    .default("pending"),

  paymentId: Joi.string().required(), // Razorpay / Stripe ID

  createdAt: Joi.date().default(Date.now)
});

module.exports = OrderValidator;
