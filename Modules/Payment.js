const { default: mongoose } = require("mongoose");




const PaymentSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User"  },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order"},
    Product: {type: mongoose.Schema.Types.ObjectId, ref: "Product"},
    amount: { type: Number, required: true },
    cardDetails: {
        CardNumber: { type: String, required: true },
        ExpiryDate: { type: String, required: true },
        SecurityCode: { type: String, required: true },
        NameOnCard: { type: String, required: true }
    },
    status: { type: String, enum: ["pending", "completed", "failed"], default: "pending" },
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model("Payment", PaymentSchema);

