import mongoose from "mongoose";

/**
 * Mongoose schema for a Task.
 *
 * @typedef {Object} Task
 * @property {string} titulo - Title of the task (required).
 * @property {string} [descripcion] - Optional description of the task.
 * @property {Date} [fechaLimite] - Deadline for the task.
 * @property {Date} [recordatorio] - Reminder date. Must be before or equal to `fechaLimite`.
 * @property {"Alta"|"Media"|"Baja"} [prioridad="Media"] - Priority level of the task.
 * @property {"Por hacer"|"Pendiente"|"Hecho"} [estado="Por hacer"] - Status of the task.
 * @property {mongoose.Types.ObjectId} userId - Reference to the associated User (required).
 * @property {number} taskNumber - Auto-incremented unique task number.
 * @property {Date} createdAt - Timestamp when the user was created (ISO-8601).
 * @property {Date} updatedAt - Timestamp when the user was last updated (ISO-8601).
 */

const taskSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String },
  fechaLimite: { type: Date },
  recordatorio: { 
    type: Date,
    validate: {
      validator: function (value) {
        return !this.fechaLimite || value <= this.fechaLimite;
      },
      message: "El recordatorio debe ser antes de la fecha límite"
    }
  },
  prioridad: { 
    type: String, 
    enum: ["Alta", "Media", "Baja"], 
    default: "Media" 
  },
  estado: { 
    type: String, 
    enum: ["Por hacer", "Haciendo", "Hecho"], 
    default: "Por hacer" 
  },
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  taskNumber: { type: Number} 
}, { timestamps: true });

/**
 * @async
 * @memberof User
 * const newTask = new Task({ title: "Buy Paint", userId: "64ff2c1a9b1c3a0012345678" });
 * await newTask.save();
 * If this is the first task for the user, taskNumber = 1
 * Otherwise, taskNumber = lastTask.taskNumber + 1
 * 
 */
taskSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastTask = await mongoose.model("Task")
    .findOne({ userId: this.userId })
    .sort({ taskNumber: -1 });
    
    this.taskNumber = lastTask ? lastTask.taskNumber + 1 : 1;
  }
  next();
});

taskSchema.index({ userId: 1, taskNumber: 1 }, { unique: true });

export default mongoose.model("Task", taskSchema);
