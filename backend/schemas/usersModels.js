import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    surname: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: [6, "La contraseña debe tener al menos 6 caracteres"]}
});

export default mongoose.model('users', userSchema)