/**
 * @fileoverview Data Access Object (DAO) for user database operations.
 * @module dao/usersDao
 * @requires schemas/usersModels
 * @author Nova Five Web Development
 * @version 1.0.0
 */

import User from '../schemas/usersModels.js';

/**
 * Data Access Object (DAO) for user-related database operations.
 * 
 * This class provides an abstraction layer between the application logic
 * and the MongoDB database. It handles all CRUD operations for user data,
 * including user creation, authentication queries, and profile management.
 * 
 * @class UsersDAO
 * @description Provides methods for:
 * - Creating new user accounts with validation
 * - Retrieving user data (single or multiple users)
 * - Updating user information
 * - Authentication and login operations
 * - Password recovery functionality
 */
class UsersDAO {

  /**
   * Creates a new user account in the database.
   * 
   * This method creates a new user document with the provided data,
   * applies Mongoose schema validation, and saves it to the MongoDB collection.
   * Password hashing and email uniqueness validation are handled by the schema.
   *
   * @async
   * @function create
   * @memberof UsersDAO
   * @param {Object} data - User data to be stored in the database.
   * @param {string} data.name - User's first name (required, min 2 characters).
   * @param {string} data.surname - User's surname (required, min 2 characters).
   * @param {number} data.age - User's age (required, minimum 13).
   * @param {string} data.email - User's email address (required, must be unique).
   * @param {string} data.password - User's password (required, min 6 characters, will be hashed).
   * @param {string} [data.resetPasswordToken] - Optional token for password reset functionality.
   * @param {Date} [data.resetPasswordExpires] - Optional expiration date for reset token.
   * @returns {Promise<Object>} The newly created user document (without password field).
   * 
   * @throws {ValidationError} When required fields are missing or invalid.
   * @throws {MongoError} When email already exists (duplicate key error).
   * @throws {Error} For other database operation failures.
   * 
   * @example
   * const userData = {
   *   name: 'John',
   *   surname: 'Doe',
   *   age: 25,
   *   email: 'john@example.com',
   *   password: 'securePassword123'
   * };
   * const newUser = await usersDAO.create(userData);
   * console.log(newUser._id); // MongoDB ObjectId
   */
  async create(data) {
    const newUser = new User(data);
    return await newUser.save();
  }

  /**
   * Retrieves all users from the database.
   * 
   * @async
   * @function getAll
   * @memberof UsersDAO
   * @returns {Promise<Array<Object>>} Array of all user documents in the collection.
   * 
   * @description
   * Fetches all user documents from the MongoDB collection.
   * Note: This method returns all users including sensitive data.
   * Consider implementing pagination and field filtering for production use.
   * 
   * @example
   * const allUsers = await usersDAO.getAll();
   * console.log(`Total users: ${allUsers.length}`);
   */
  async getAll() {
    return await User.find();
  }

  /**
   * Retrieves a single user by their MongoDB ObjectId.
   * 
   * @async
   * @function getOne
   * @memberof UsersDAO
   * @param {string} id - The MongoDB ObjectId of the user to retrieve.
   * @returns {Promise<Object|null>} The user document if found, null otherwise.
   * 
   * @throws {CastError} When the provided id is not a valid MongoDB ObjectId.
   * @throws {Error} For other database operation failures.
   * 
   * @example
   * const user = await usersDAO.getOne('507f1f77bcf86cd799439011');
   * if (user) {
   *   console.log(`Found user: ${user.name} ${user.surname}`);
   * } else {
   *   console.log('User not found');
   * }
   */
  async getOne(id) {
    return await User.findById(id);
  }

  /**
   * Finds a user for authentication by email and password.
   *
   * @async
   * @function findForLogin
   * @memberof UsersDAO
   * @param {string} email - The user's email address.
   * @param {string} password - The user's plain text password.
   * @returns {Promise<Object|null>} The user document if credentials match, null otherwise.
   * 
   * @description
   * This method finds a user by email and compares the provided password with the hashed password
   * stored in the database using bcrypt.compare(). This ensures secure password verification.
   * 
   * @example
   * const user = await usersDAO.findForLogin('user@example.com', 'plainTextPassword');
   * if (user) {
   *   console.log('Login successful');
   * } else {
   *   console.log('Invalid credentials');
   * }
   */
  async findForLogin(email, password) {
    const user = await User.findOne({ email });
    if (!user) return null;
    
    const isPasswordValid = await user.comparePassword(password);
    return isPasswordValid ? user : null;
  }

  /**
   * Finds a user by their password reset token.
   *
   * @async
   * @function findByResetToken
   * @memberof UsersDAO
   * @param {string} token - The reset password token.
   * @returns {Promise<Object|null>} The user document if found, otherwise `null`.
   */
  async findByResetToken(token) {
      return await User.findOne({ resetPasswordToken: token });
  }

  /**
   * Finds a user by email.
   *
   * @async
   * @function findByEmail
   * @memberof UsersDAO
   * @param {string} email - The email to search for.
   * @returns {Promise<Object|null>} The user document if found, otherwise `null`.
   */
  async findByEmail(email) {
    return await User.findOne({ email});
  }

  /**
   * Updates an existing user's data by ID.
   * 
   * @async
   * @function update
   * @memberof UsersDAO
   * @param {string} id - The MongoDB ObjectId of the user to update.
   * @param {Object} data - Object containing the fields to update.
   * @param {string} [data.name] - Updated first name.
   * @param {string} [data.surname] - Updated surname.
   * @param {number} [data.age] - Updated age.
   * @param {string} [data.email] - Updated email (must remain unique).
   * @param {string} [data.password] - Updated password (will be hashed).
   * @returns {Promise<Object|null>} The updated user document, or null if not found.
   * 
   * @description
   * Updates user data using Mongoose's findByIdAndUpdate method with the 'new: true'
   * option to return the updated document. Only provided fields will be updated.
   * 
   * @throws {CastError} When the provided id is not a valid MongoDB ObjectId.
   * @throws {ValidationError} When updated data doesn't meet schema requirements.
   * @throws {MongoError} When email uniqueness constraint is violated.
   * 
   * @example
   * const updatedUser = await usersDAO.update('507f1f77bcf86cd799439011', {
   *   name: 'John Updated',
   *   age: 26
   * });
   * console.log(updatedUser.name); // 'John Updated'
   */
  async updateById(id, data) {
    return await User.findByIdAndUpdate(id, data, { 
      new: true,
      runValidators: true 
    });
  }

  /**
   * Deletes a user by their ID from the database.
   *
   * @async
   * @function deleteById
   * @memberof UsersDAO
   * @param {string} id - The MongoDB ObjectId of the user to delete.
   * @returns {Promise<Object|null>} The deleted user document if found,
   * or `It does not exist` if no user with the given ID exists.
   *
   * @throws {CastError} When the provided id is not a valid MongoDB ObjectId.
   *
   * @example
   * const deletedUser = await usersDAO.deleteById('507f1f77bcf86cd799439011');
   * if (deletedUser) {
   *   console.log('Usuario eliminado:', deletedUser.email);
   * } else {
   *   console.log('Usuario no encontrado');
   * }
   */
   async deleteById(id) {
    return await User.findByIdAndDelete(id);
  }
}

export default new UsersDAO();