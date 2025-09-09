import User from '../schemas/usersModels.js';

/**
 * Data Access Object (DAO) for user operations.
 * Provides methods to create users, retrieve all users, retrieve one user,
 * and handle login and password recovery queries.
 */
class UsersDAO {

  /**
   * Creates a new user.
   *
   * @async
   * @function create
   * @memberof UsersDAO
   * @param {Object} data - User data to be stored in the database.
   * @param {string} data.name - User's first name (required).
   * @param {string} data.surname - User's surname (required).
   * @param {number} data.age - User's age (required).
   * @param {string} data.email - User's email (must be unique and required).
   * @param {string} data.password - User's password (required, minimum 6 characters).
   * @param {string} [data.resetPasswordToken] - Optional reset password token.
   * @param {Date} [data.resetPasswordExpires] - Optional expiration date for reset token.
   * @returns {Promise<Object>} The newly created user document.
   */
  async create(data) {
    const newUser = new User(data);
    return await newUser.save();
  }

// READ: all the documents in the collection
 async getAll() {
  return await User.find();
 }

 //READ: only one user
async getOne(id) {
  return await User.findById(id);
}

//UPDATE: edit an existing user's data
async update(id, data) {
  return await User.findByIdAndUpdate(id, data, { new: true });
}
}



export default new UsersDAO();