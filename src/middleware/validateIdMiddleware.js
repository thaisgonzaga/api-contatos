const idSchema = require('../utils/schemas/idSchema');

function validateIdMiddleware(req, res, next) {
    const { error } = idSchema.validate(req.params);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    next();
}

module.exports = validateIdMiddleware;