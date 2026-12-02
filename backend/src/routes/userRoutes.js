import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getMyProfile, getAllUsers, getUserById, updateMyProfile, deleteMyAccount, searchUsers, getUsersWithPagination } from "../controllers/userController.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/profile", protect, getMyProfile);

router.get(
    "/",
    protect,
    authorizeRoles("ADMIN"),
    getAllUsers
);

router.get(
    "/search",
    protect,
    authorizeRoles("ADMIN"),
    searchUsers
);

router.get(
    "/pagination",
    protect,
    authorizeRoles("ADMIN"),
    getUsersWithPagination
);

router.get("/:id", protect, getUserById);

router.put("/profile", protect, updateMyProfile);

router.delete("/profile", protect, deleteMyAccount);

export default router;