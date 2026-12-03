const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile,
    logoutUser
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Protected profile
router.get("/profile", protect, getProfile);

// Admin-only route
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
    res.status(200).json({
        message: "Welcome Admin"
    });
});

// Logout
router.post("/logout", logoutUser);

module.exports = router;