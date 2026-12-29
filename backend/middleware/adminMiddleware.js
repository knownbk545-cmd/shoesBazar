const User = require('../models/User');

const adminOnly = async (req, res, next) => {
    try {

        if (!req.user || !req.user.id) {
            return res.status(401).json({
                message: 'User authentication required'
            });
        }

        const user = await User.findById(req.user.id);


        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({
                message: 'Access denied. Admin only.',
                yourRole: user.role
            });
        }

        next();

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = adminOnly;