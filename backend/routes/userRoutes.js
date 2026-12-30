
const express = require('express');
const router = express.Router();

const {
    registerUser,
    loginUser,
    logoutUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser,
    getMe
} = require('../controllers/userControllers');

const protect = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// Logged-in user
router.get('/me', protect, getMe);

// Admin routes
router.get('/', protect, adminOnly, getUsers);
router.get('/:id', protect, adminOnly, getUser);
router.put('/:id', protect, adminOnly, updateUser);
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
