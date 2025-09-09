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
 */

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: [6, "La contraseña debe tener al menos 6 caracteres"]},
    resetPasswordToken: String,
    resetPasswordExpires: Date
});

export default mongoose.model('users', userSchema)