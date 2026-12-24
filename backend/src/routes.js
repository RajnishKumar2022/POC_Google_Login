import { Router } from "express"
import { createTodo, deleteTodoById, getAllTodos, getTodoById, updateTodoById } from "./todo.controller.js"

import { changePassword, forgotPassword, getMe, logOut, loginUser, registerUser } from "./user.controller.js"
import { get } from "mongoose";
const router = Router()


router.get("/me", getMe)
router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/logout", logOut)
router.patch("/forgotpass", forgotPassword)
router.patch("/changepass", changePassword)

router.get("/todos", getAllTodos)
router.get("/todo/:id", getTodoById)
router.post("/todo", createTodo)
router.delete("/deletetodo/:id", deleteTodoById)
router.patch("/updatetodo/:id", updateTodoById)

export {
    router
}