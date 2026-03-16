const contactSchema = require('../utils/schemas/contactSchema');

function validateContactMiddleware(req, res, next) {
    const { error } = contactSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            error: error.details[0].message
        });
    }

    next();
}

module.exports = validateContactMiddleware;