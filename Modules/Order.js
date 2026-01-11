const  mongoose = require("mongoose")
const OrderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    ContactEmail: {type: String, required: true},
    Address: {
        House: {type: String, required: true},
        Appartment: {type: String, required: true},
        Area: {type: String, required:  true}, 
        landmark: {type: String, required: true},   
        City: {type: String, required: true},
        PostalCode: {type: String, required: true},
        Country: {type: String, required: true}
    },
    products: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    totalAmount: { type: Number, required: true },
    status: { type: String, enum: ["pending", "Ready to Ship", "shipped", "delivered"], default: "pending" },
    createdAt: { type: Date, default: Date.now },
    paymentId: { type: mongoose.Schema.Types.ObjectId, ref: "Payment" }
})

module.exports = mongoose.model("Order", OrderSchema);