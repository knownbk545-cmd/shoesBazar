
const { z } = require('zod');

// EMAIL REGEX
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// REGISTER VALIDATION
const registerSchema = z.object({
    name: z.string()
        .trim()
        .min(3, 'Name must contain at least 3 characters'),

    email: z.string()
        .trim()
        .regex(emailRegex, 'Please enter a valid email address'),

    password: z.string()
        .regex(
            passwordRegex,
            'Password must contain 8 characters, uppercase, lowercase, number and special character'
        )
});

// LOGIN VALIDATION
const loginSchema = z.object({
    email: z.string()
        .trim()
        .regex(emailRegex, 'Invalid email address'),

    password: z.string()
        .min(1, 'Password is required')
});

// UPDATE USER VALIDATION
const updateUserSchema = z.object({
    name: z.string().trim().min(3).optional(),

    email: z.string()
        .trim()
        .regex(emailRegex, 'Invalid email address')
        .optional(),

    role: z.enum(['admin', 'customer']).optional()
}).strict();

module.exports = {
    registerSchema,
    loginSchema,
    updateUserSchema
};
