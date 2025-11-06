import Joi from "joi";

// Schema de validación para crear producto
export const crearProductoSchema = Joi.object({
    nombre: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .required()
        .messages({
            'string.base': 'El nombre debe ser texto',
            'string.min': 'El nombre del producto debe tener al menos 2 caracteres',
            'string.max': 'El nombre del producto no puede tener más de 100 caracteres',
            'string.empty': 'El nombre del producto no puede estar vacío',
            'any.required': 'El nombre del producto es requerido'
        }),
    descripcion: Joi.string()
        .min(10)
        .max(500)
        .trim()
        .allow('')
        .optional()
        .messages({
            'string.base': 'La descripción debe ser texto',
            'string.min': 'La descripción debe tener al menos 10 caracteres',
            'string.max': 'La descripción no puede tener más de 500 caracteres'
        }),
    precio: Joi.number()
        .positive()
        .precision(2)
        .min(0.01)
        .max(999999.99)
        .required()
        .messages({
            'number.base': 'El precio debe ser un número',
            'number.positive': 'El precio debe ser un número positivo',
            'number.min': 'El precio mínimo es 0.01',
            'number.max': 'El precio máximo es 999,999.99',
            'any.required': 'El precio es requerido'
        }),
    categoria: Joi.string()
        .hex()
        .length(24)
        .required()
        .messages({
            'string.base': 'La categoría debe ser texto',
            'string.hex': 'La categoría debe ser un ID válido',
            'string.length': 'La categoría debe ser válida',
            'string.empty': 'La categoría no puede estar vacía',
            'any.required': 'La categoría es requerida'
        })
});

// Schema de validación para actualizar producto
export const actualizarProductoSchema = Joi.object({
    nombre: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .optional()
        .messages({
            'string.base': 'El nombre debe ser texto',
            'string.min': 'El nombre del producto debe tener al menos 2 caracteres',
            'string.max': 'El nombre del producto no puede tener más de 100 caracteres',
            'string.empty': 'El nombre del producto no puede estar vacío'
        }),
    descripcion: Joi.string()
        .min(10)
        .max(500)
        .trim()
        .allow('')
        .optional()
        .messages({
            'string.base': 'La descripción debe ser texto',
            'string.min': 'La descripción debe tener al menos 10 caracteres',
            'string.max': 'La descripción no puede tener más de 500 caracteres'
        }),
    precio: Joi.number()
        .positive()
        .precision(2)
        .min(0.01)
        .max(999999.99)
        .optional()
        .messages({
            'number.base': 'El precio debe ser un número',
            'number.positive': 'El precio debe ser un número positivo',
            'number.min': 'El precio mínimo es 0.01',
            'number.max': 'El precio máximo es 999,999.99'
        }),
    categoria: Joi.string()
        .hex()
        .length(24)
        .optional()
        .messages({
            'string.base': 'La categoría debe ser texto',
            'string.hex': 'La categoría debe ser un ID válido',
            'string.length': 'La categoría debe ser válida',
            'string.empty': 'La categoría no puede estar vacía'
        })
}).min(1).messages({
    'object.min': 'Debe proporcionar al menos un campo para actualizar'
});

// Función helper para validar y obtener errores formateados
export const validateProducto = (schema, data) => {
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
