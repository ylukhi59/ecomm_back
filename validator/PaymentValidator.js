const Joi = require("joi");




const PaymentValidator = Joi.object({
    user: Joi.string().required(),
    order: Joi.string().required(),
    Product: Joi.string().required(),
    amount: Joi.number().required(),
    cardDetails: Joi.object({
        CardNumber: Joi.string().required(),
        ExpiryDate: Joi.string().required(),
        SecurityCode: Joi.string().required(),
        NameOnCard: Joi.string().required()
    }).required(),
    status: Joi.string().valid("pending", "completed", "failed").default("pending"),
    createdAt: Joi.date().default(Date.now)
});


module.exports = PaymentValidator;
