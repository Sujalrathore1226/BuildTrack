
const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');

const { registerUser, loginUser } = require('../controllers/authController');

// Register Route
router.post('/register', registerUser);

// Login Route
router.post('/login', loginUser);

router.get('/profile', protect, (req, res) => {

    res.status(200).json({
        message: "Profile accessed successfully",
        user: req.user
    });

});

module.exports = router;
