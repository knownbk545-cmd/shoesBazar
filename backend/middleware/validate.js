const validate = (schema) => (req, res, next) => {
    try {
        // Convert price into number
        if (req.body.price !== undefined) {
            req.body.price = Number(req.body.price);
        }

        // Convert size into array
        if (typeof req.body.size === 'string') {
            req.body.size = JSON.parse(req.body.size);
        }

        const result = schema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                message: 'Validation failed',
                errors: result.error.issues
            });
        }

        req.body = result.data;
        next();

    } catch (error) {
        return res.status(400).json({
            message: error.message
        });
    }
};

module.exports = validate;
