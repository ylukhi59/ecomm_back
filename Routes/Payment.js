const { GetPaymentDetails, GetSinglePaymentDetails, NewPayment, DeletePayment } = require('../Controllers/Payment')
const PaymentSchemaMiddleware = require('../Middleware/PaymentSchemaMiddleware')

const router = require('express').Router()


router.get('/', GetPaymentDetails)

router.get('/:id', GetSinglePaymentDetails)

router.post('/Pay', PaymentSchemaMiddleware ,  NewPayment)

router.delete('/:id', DeletePayment)

module.exports = router