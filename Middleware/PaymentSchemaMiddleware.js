const  PaymentValidator = require("../validator/PaymentValidator");


function PaymentSchemaMiddleware(req, res, next) {
    const {err} = PaymentValidator.validate(req.body);
    if(err) {
        return res.status(400).json({error: err.details[0].message});
    }
    next();
}

module.exports = PaymentSchemaMiddleware;