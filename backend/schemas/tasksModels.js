import mongoose from "mongoose";

/**
 * Mongoose schema for a Task.
 *
 * @typedef {Object} Task
 * @property {string} titulo - Title of the task (required).
 * @property {string} [descripcion] - Optional description of the task.
 * @property {string[]} [etiquetas] - Tags associated with the task.
 * @property {Date} [fechaLimite] - Deadline for the task.
 * @property {Date} [recordatorio] - Reminder date. Must be before or equal to `fechaLimite`.
 * @property {"Alta"|"Media"|"Baja"} [prioridad="Media"] - Priority level of the task.
 * @property {"Por hacer"|"Pendiente"|"Hecho"} [estado="Por hacer"] - Status of the task.
 * @property {mongoose.Types.ObjectId} userId - Reference to the associated User (required).
 * @property {number} taskNumber - Auto-incremented unique task number.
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
    enum: ["Por hacer", "Pendiente", "Hecho"], 
    default: "Por hacer" 
  },
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
  taskNumber: { type: Number, unique: true } 
});

// Middleware
taskSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastTask = await mongoose.model("Task").findOne().sort({ taskNumber: -1 });
    this.taskNumber = lastTask ? lastTask.taskNumber + 1 : 1;
  }
  next();
});

export default mongoose.model("Task", taskSchema);
