const { verifyToken } = require('../utils/jwt');

const protect = (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: 'No authentication cookie found'
            });
        }

        req.user = verifyToken(token);
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

module.exports = protect;