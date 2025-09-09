import mongoose from "mongoose";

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
