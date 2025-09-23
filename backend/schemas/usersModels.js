import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Task from "./tasksModels.js";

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

/**
 * Pre-save middleware for the User schema.
 * 
 * This middleware automatically hashes the password before saving the user
 * document in the database. The hashing is performed only if the password 
 * has been modified. It uses bcrypt with a salt round of 10.
 *
 * @function
 * @param {Function} next - Callback to pass control to the next middleware.
 * @throws {Error} Will pass an error to `next()` if hashing fails.
 */
userSchema.pre('save', async function(next) {
    // Only hash if the password has been modified
    if (!this.isModified('password')) return next();
    
    try {
        // Hash the password with 10 salt rounds
        const hashedPassword = await bcrypt.hash(this.password, 10);
        this.password = hashedPassword;
        next();
    } catch (error) {
        next(error);
    }
});

/**
 * Compare a plain text password with the hashed password stored in the database.
 *
 * @async
 * @function comparePassword
 * @memberof User
 * @instance
 * @param {string} candidatePassword - The plain text password provided by the user.
 * @returns {Promise<boolean>} - Returns true if the passwords match, false otherwise.
 */
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};



/**
 * Middleware to delete associated tasks when a user is deleted
 * @async
 * @memberof User
 * @example
 * When deleting a user:
 * await usersDAO.deleteById("64ff2c1a9b1c3a0012345678");
 * All tasks of this user are automatically removed from the database.
 * 
 */

userSchema.pre("findOneAndDelete", async function(next) {
    const user = await this.model.findOne(this.getFilter());
    if (user) {
        await Task.deleteMany({ userId: user._id }); 
    }
    next();
});

export default mongoose.model('users', userSchema)