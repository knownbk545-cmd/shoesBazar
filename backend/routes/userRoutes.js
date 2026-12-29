
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');
const validate = require('../middleware/validate');

const {
    registerSchema,
    loginSchema,
    updateUserSchema
} = require('../validations/userValidation');

const {
    registerUser,
    loginUser,
    logoutUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser
} = require('../controllers/userControllers');

// PUBLIC ROUTES
router.post('/register', validate(registerSchema), registerUser);

router.post('/login', validate(loginSchema), loginUser);

router.post('/logout', logoutUser);

// ADMIN ONLY ROUTES
router.get('/', protect, adminOnly, getUsers);

router.get('/:id', protect, adminOnly, getUser);

router.put(
    '/:id',
    protect,
    adminOnly,
    validate(updateUserSchema),
    updateUser
);

router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
