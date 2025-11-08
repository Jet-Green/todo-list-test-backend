import express, { response } from "express"

const router = express.Router()
import { TaskModel } from "../models/Task.js"

// http://localhost:5000/tasks/get-all
router.get("/get-all", async (request, response) => {
  try {
    const now = new Date()
    let tasksFromDb = await TaskModel.find({
      deadline: {
        $gte: now
      }
    })

    return response.json(tasksFromDb)
  } catch (error) {
    return response.json([])
  }
})

router.post("/add-task", async (request, response) => {
  try {
    const { title, notes, deadline } = request.body
    const newTask = await TaskModel.create({ title, notes, deadline })
    return response.json(newTask)
  } catch (error) {
    return response.json({})
  }
})

router.post("/delete-task", async (request, response) => {
  try {
    const { _id } = request.body // const _id = request.body._id

    let res = await TaskModel.findByIdAndDelete(_id)

    if (res?._id) {
      return response.send(true)
    }
    return response.send(false)
  } catch (error) {
    return response.send(false)
  }
})

router.post("/edit-task", async (request, response) => {
  try {
    const { title, notes, _id } = request.body
    return response.json(await TaskModel.findByIdAndUpdate(_id, { title, notes }), { new: true })
  } catch (error) {
    return response.json({})
  }
})


export default router