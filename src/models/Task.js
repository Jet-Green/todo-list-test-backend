import mongoose from "mongoose"

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  notes: { type: String, required: true },
  deadline: { type: Date, required: true }
}, {
  timestamps: true,
})

export const TaskModel = mongoose.model("Task", taskSchema)