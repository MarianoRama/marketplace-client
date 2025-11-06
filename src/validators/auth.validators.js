import Joi from "joi";

// Schema de validación para login -
export const loginSchema = Joi.object({
    username: Joi.string()
        .alphanum()
        .min(3)
        .max(30)
        .required()
        .messages({
            'string.base': 'El username debe ser texto',
            'string.alphanum': 'El username solo puede contener letras y números',
            'string.min': 'El username debe tener al menos 3 caracteres',
            'string.max': 'El username no puede tener más de 30 caracteres',
            'string.empty': 'El username no puede estar vacío',
            'any.required': 'El username es requerido'
        }),
    password: Joi.string()
        .min(6)
        .required()
        .messages({
            'string.base': 'La contraseña debe ser texto',
            'string.min': 'La contraseña debe tener al menos 6 caracteres',
            'string.empty': 'La contraseña no puede estar vacía',
            'any.required': 'La contraseña es requerida'
        })
});

// Schema de validación para registro
export const registerSchema = Joi.object({
    username: Joi.string()
        .alphanum()
        .min(3)
        .max(30)
        .required()
        .messages({
            'string.base': 'El username debe ser texto',
            'string.alphanum': 'El username solo puede contener letras y números',
            'string.min': 'El username debe tener al menos 3 caracteres',
            'string.max': 'El username no puede tener más de 30 caracteres',
            'string.empty': 'El username no puede estar vacío',
            'any.required': 'El username es requerido'
        }),
    password: Joi.string()
        .min(6)
        .pattern(new RegExp('^[a-zA-Z0-9]{6,30}$'))
        .required()
        .messages({
            'string.base': 'La contraseña debe ser texto',
            'string.min': 'La contraseña debe tener al menos 6 caracteres',
            'string.pattern.base': 'La contraseña debe contener solo letras y números',
            'string.empty': 'La contraseña no puede estar vacía',
            'any.required': 'La contraseña es requerida'
        }),
    confirmPassword: Joi.valid(Joi.ref('password'))
        .required()
        .messages({
            'any.only': 'Las contraseñas no coinciden',
            'any.required': 'La confirmación de contraseña es requerida'
        })
});

// Función helper para validar y obtener errores formateados
export const validateAuth = (schema, data) => {
    const { error } = schema.validate(data, { abortEarly: false });
    
    if (!error) {
        return { valid: true, errors: null };
    }
    
    // Formatear errores para mostrar en UI
    const errors = {};
    error.details.forEach((detail) => {
        const key = detail.path[0];
        if (!errors[key]) {
            errors[key] = detail.message;
        }
    });
    
    return { valid: false, errors };
};
