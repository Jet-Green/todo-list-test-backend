import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./db.js"
import tasksRouter from "./routes/tasksRoutes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())



app.get("/", (request, response) => {
  response.send("Hello world!")
})

app.use("/tasks", tasksRouter)


const port = process.env.PORT || 3000
await connectDB()
app.listen(port, () => console.log("Server is running on port " + port))