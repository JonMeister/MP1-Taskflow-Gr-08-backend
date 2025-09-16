// CRUD Logic para Tasks

import Task from '../schemas/tasksModels.js';


/**
 * Data Access Object (DAO) for task operations.
 * Provides methods to create tasks, retrieve all tasks by user, and retrieve a single task by ID.
 */
/**
 * Data access layer for Tasks collection.
 * @class TasksDAO
 */
class TasksDAO {
  /**
   * Creates a new task.
   *
   * @async
   * @function create
   * @memberof TasksDAO
   * @param {Object} data - Task data to be stored in the database.
   * @param {string} data.titulo - Task title (required).
   * @param {string} [data.descripcion] - Optional description of the task.
   * @param {string[]} [data.etiquetas] - Optional list of tags associated with the task.
   * @param {Date} [data.fechaLimite] - Optional due date for the task.
   * @param {Date} [data.recordatorio] - Optional reminder date, must be before or equal to `fechaLimite`.
   * @param {"Alta"|"Media"|"Baja"} [data.prioridad="Media"] - Task priority (default is "Media").
   * @param {"Por hacer"|"Pendiente"|"Hecho"} [data.estado="Por hacer"] - Task status (default is "Por hacer").
   * @param {string} data.userId - ID of the user who owns the task (required, must reference `User`).
   * @param {number} [data.taskNumber] - Optional unique task number, used for ordering.
   * @returns {Promise<Object>} The newly created task document.
   */
  async create(data) {
    const newTask = new Task(data);
    return await newTask.save();
  }

  /**
   * Retrieves all tasks belonging to a specific user.
   *
   * @async
   * @function getAllByUser
   * @memberof TasksDAO
   * @param {string} userId - The ID of the user whose tasks will be retrieved.
   * @returns {Promise<Object[]>} An array of task documents, sorted by `taskNumber`.
   */
  async getAllByUser(userId) {
    return await Task.find({ userId }).sort({ taskNumber: 1 }).lean();
  }

  /**
   * Retrieves a single task by its id.
   * @async
   * @function getById
   * @param {string} id - Task id
   * @returns {Promise<Object|null>} Task document or null
   */
  async getById(id) {
    return await Task.findById(id).lean();
  }
  

  /**
   * Updates a task by its ID in the database.
   *
   * @async
   * @function updateById
   * @param {string} id - The ID of the task to update.
   * @param {Object} data - The fields and values to update in the task.
   * @returns {Promise<Object|null>} The updated task document if found, 
   * or `null` if no task with the given ID exists.
   */
  async updateById(id, data) {
    return await Task.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true, 
    });
  }

  /**
   * Deletes a task by its ID from the database.
   *
   * @async
   * @function deleteById
   * @param {string} id - The ID of the task to delete.
   * @returns {Promise<Object|null>} The deleted task document if found,
   * or `not available` if no task with the given ID exists.
   */
  async deleteById(id) {
    return await Task.findByIdAndDelete(id);
  }


}

export default new TasksDAO();