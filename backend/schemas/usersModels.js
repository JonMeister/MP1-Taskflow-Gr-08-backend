import mongoose from "mongoose";

/**
 * Mongoose schema for a User.
 *
 * @typedef {Object} User
 * @property {string} name - User's first name (required).
 * @property {string} surname - User's last name (required).
 * @property {number} age - User's age (required).
 * @property {string} email - User's email (required, unique).
 * @property {string} password - User's hashed password (required, minimum length 6).
 * @property {string} [resetPasswordToken] - Token used for password recovery.
 * @property {Date} [resetPasswordExpires] - Expiration date for the password recovery token.
 * @property {Date} createdAt - Timestamp when the user was created (ISO-8601).
 * @property {Date} updatedAt - Timestamp when the user was last updated (ISO-8601).
 */
 

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true, min: [13, "La edad mínima permitida es 13 años"]  },
    password: { type: String, required: true, minlength: [8, "La contraseña debe tener al menos 6 caracteres"]},
    resetPasswordToken: String,
    resetPasswordExpires: Date,
}, { timestamps: true });

export default mongoose.model('users', userSchema)