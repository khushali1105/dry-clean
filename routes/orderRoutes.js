import express from 'express';
import {
    createOrder, getMyOrders, respondToOrder, getAllOrders,
    getShopActiveOrders, getAllRequests, updateOrder, deleteOrder,
    assignDeliveryAndNotify, calculatePrice
} from "../controllers/orderController.js";
import { authMiddleware, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createOrder);
router.post("/calculate-price", authMiddleware, calculatePrice);
router.get("/OrderHistory", authMiddleware, getMyOrders);
router.get("/all", authMiddleware, getAllOrders);
router.get("/shop/active", authMiddleware, getShopActiveOrders);
router.put("/action", authMiddleware, respondToOrder);
router.get("/requests", authMiddleware, getAllRequests);

// Admin operations
router.put("/assign-delivery", authMiddleware, authorizeRoles("Admin"), assignDeliveryAndNotify);
router.put("/:id", authMiddleware, authorizeRoles("Admin"), updateOrder);
router.delete("/:id", authMiddleware, authorizeRoles("Admin"), deleteOrder);

export default router;
