const OrderValidator = require("../validator/Order");

function OrderSchemaMiddleware(req, res, next) {
  const { error } = OrderValidator.validate(req.body, {
    abortEarly: true,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  next();
}

module.exports = OrderSchemaMiddleware;
