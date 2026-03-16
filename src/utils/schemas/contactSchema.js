const Joi = require('joi');

const contactSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(100)
        .required()
        .messages({
            'string.empty': 'O nome é obrigatório',
            'string.min': 'O nome deve ter pelo menos 2 caracteres'
        }),

    phoneNumber: Joi.string()
        .pattern(/^[0-9]{10,11}$/)
        .required()
        .messages({
            'string.pattern.base': 'Telefone deve ter 10 ou 11 números'
        }),

    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.email': 'Email inválido'
        }),

    favorite: Joi.boolean()
        .optional()
});

module.exports = contactSchema;