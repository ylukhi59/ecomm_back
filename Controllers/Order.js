const OrderSchema = require('../Modules/Order')
const orderValidator = require('../validator/Order')

async function GetOrderData(req,res) {
    try {
        const userId = req.user?.id || req.user?._id;
        if (!userId) return res.status(401).json({ status: 401, message: "Unauthorized" });

        const GetOrder = await OrderSchema.find({ user: userId }).populate({ path: 'products', select: 'name photos price' });

        res.json({
            status: 200,
            message: "Order Data Fetch Successfully",
            data: GetOrder
        });
    } catch (err) {
        res.status(500).json({ status: 500, message: "Failed to fetch orders", error: err.message });
    }
}

async function GetSingleOrder(req,res) {
    try {
        const id = req.params.id;
        const Order = await OrderSchema.findById(id).populate({ path: 'products', select: 'name photos price' });
        if (!Order) {
            return res.status(404).json({ status: 404, message: "Order not found" });
        }

        // Ensure the logged-in user owns the order
        if (Order.user && Order.user.toString() !== (req.user?.id || req.user?._id?.toString())) {
            return res.status(403).json({ status: 403, message: "Forbidden" });
        }

        res.json({
            status: 200,
            message: "Order fetched successfully",
            data: Order
        });
    } catch (err) {
        res.status(500).json({ status: 500, message: "Failed to fetch order", error: err.message });
    }
}


async function AddOrder(req, res) {
  try {
    // 🔐 Attach logged-in user from JWT
    req.body.user = req.user.id;

    // 🧠 Handle form-data products
    if (typeof req.body.products === "string") {
      try {
        req.body.products = JSON.parse(req.body.products);
      } catch (e) {
        return res.status(400).json({
          status: 400,
          message: "Invalid products format"
        });
      }
    }

    const orderData = await OrderSchema.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Order added successfully",
      data: orderData
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Order creation failed",
      error: err.message
    });
  }
}


async function DeleteOrder(req,res) {
    try {
        const orderId = req.params.id;
        // Only delete if the order belongs to the logged-in user
        const deletedOrder = await OrderSchema.findOneAndDelete({ _id: orderId, user: req.user?.id || req.user?._id });
        if (!deletedOrder) {
            return res.status(404).json({ status: 404, message: "Order not found or you're not authorized to delete it" });
        }
        res.json({ status: 200, message: "Order deleted successfully", data: deletedOrder });
    } catch (err) {
        res.status(400).json({ status: 400, message: "Order deletion failed", error: err.message });
    }
}


module.exports = {GetOrderData, GetSingleOrder, AddOrder, DeleteOrder}


