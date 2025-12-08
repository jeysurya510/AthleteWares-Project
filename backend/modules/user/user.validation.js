import Joi from "joi";

/**
 * 🧾 REGISTER VALIDATION SCHEMA
 */
export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(80).required().messages({
    "string.empty": "Name is required",
    "string.min": "Name must be at least 2 characters",
  }),

  email: Joi.string().email().required().messages({
    "string.email": "Enter a valid email",
    "string.empty": "Email is required",
  }),

  phone: Joi.string()
    .pattern(/^\d{10}$/)
    .required()
    .messages({
      "string.pattern.base": "Phone number must be 10 digits",
      "string.empty": "Phone is required",
    }),

  password: Joi.string().min(6).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be minimum 6 characters",
  }),

  confirmPassword: Joi.any()
    .valid(Joi.ref("password"))
    .required()
    .messages({
      "any.only": "Passwords do not match",
      "any.required": "Confirm password is required",
    }),
});

/**
 * 🔐 LOGIN VALIDATION
 */
export const loginSchema = Joi.object({
  emailOrPhone: Joi.string().required().messages({
    "string.empty": "Email or phone is required",
  }),

  password: Joi.string().required().messages({
    "string.empty": "Password is required",
  }),
});

/**
 * 🔑 FORGOT PASSWORD VALIDATION
 */
export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Enter valid registered email",
    "string.empty": "Email is required",
  }),
});

/**
 * 🔄 RESET PASSWORD VALIDATION
 */
export const resetPasswordSchema = Joi.object({
  token: Joi.string().required().messages({
    "string.empty": "Reset Token is required",
  }),

  newPassword: Joi.string().min(6).required().messages({
    "string.empty": "New password is required",
    "string.min": "Password must be minimum 6 characters",
  }),

  confirmPassword: Joi.any()
    .valid(Joi.ref("newPassword"))
    .required()
    .messages({
      "any.only": "Passwords do not match",
      "any.required": "Confirm password is required",
    }),
});
