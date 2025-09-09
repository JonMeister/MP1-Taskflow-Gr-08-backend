// CRUD Logic para Tasks

import Task from '../schemas/tasksModels.js';

class TasksDAO {
  // CREATE: Create a new task
  async create(data) {
    const newTask = new Task(data);
    return await newTask.save();
  }

  // READ: Get all tasks
  async getAll() {
    return await Task.find().sort({ taskNumber: 1 }).lean();
  }

  // READ: Get a single task per ID
  async getById(id) {
    return await Task.findById(id).lean();
  }

}

export default new TasksDAO();