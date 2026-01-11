const {
  GetOrderData,
  AddOrder,
  DeleteOrder,
  GetSingleOrder
} = require('../Controllers/Order');

const OrderSchemaMiddleware = require('../Middleware/OrderMiddleware');
const { tokenauth: authMiddleware } = require('../Middleware/auth');

const router = require('express').Router();

/**
 * USER ROUTES
 */

// Get logged-in user's orders
router.get(
  '/',
  authMiddleware,
  GetOrderData
);

// Get single order of logged-in user
router.get(
  '/single/:id',
  authMiddleware,
  GetSingleOrder
);

// Create order
router.post(
  '/add',
  authMiddleware,
  OrderSchemaMiddleware,
  AddOrder
);

// Delete own order
router.delete(
  '/:id',
  authMiddleware,
  DeleteOrder
);

module.exports = router;
