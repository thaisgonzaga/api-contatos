const Joi = require('joi');

const idSchema = Joi.object({
    id: Joi.string()
        .uuid()
        .required()
        .messages({
            'string.guid': 'ID deve ser um UUID válido'
        })
});

module.exports = idSchema;