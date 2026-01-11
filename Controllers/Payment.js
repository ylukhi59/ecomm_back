const PaymentSchema = require("../Modules/Payment");

async function GetPaymentDetails(req,res) {

        const payment = await PaymentSchema.find()
        res.json({
            status: 200,
            message: "Payment details retrieved successfully",
            data: payment
        })
        
}
async function GetSinglePaymentDetails(req,res) {

    const { id } = req.params;
        const payment = await PaymentSchema.findById(id)
        res.json({
            status: 200,
            message: "Payment details retrieved successfully",
            data: payment
        })

}



async function NewPayment(req,res) {
    const payload = req.body

const payment = await PaymentSchema.create(payload)
res.json({
    status: 200,
    message: "Payment added successfully",
    data: payment
})

}

async function DeletePayment(req,res) {
    const { id } = req.params;
    await PaymentSchema.findByIdAndDelete(id)
    res.json({
        status: 200,
        message: "Payment deleted successfully"
    })
}

module.exports = { GetPaymentDetails , GetSinglePaymentDetails , NewPayment , DeletePayment }