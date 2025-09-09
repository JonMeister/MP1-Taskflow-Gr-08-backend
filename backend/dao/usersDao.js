import User from '../schemas/usersModels.js';

// CREATE: new user
class UsersDAO {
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

}

export default new UsersDAO();