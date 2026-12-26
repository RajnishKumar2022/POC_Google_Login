import { Router } from "express"
import { createTodo, deleteTodoById, getAllTodos, getTodoById, updateTodoById } from "./todo.controller.js"

import { changePassword, forgotPassword, getMe, logOut, loginUser, registerUser } from "./user.controller.js"

import {verifyJWT, verifyJWTCookies } from "./middlewares.js"
import {updateTodoSchema, validateTodoSchemaPatch } from "./validateTodoSchema.js"

const router = Router()


router.get("/me", verifyJWT, getMe)
router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/logout", verifyJWT, logOut)
router.patch("/forgotpass", forgotPassword)
router.patch("/changepass", verifyJWT, changePassword)

router.get("/todos", verifyJWT, getAllTodos)
router.get("/todo/:id", verifyJWT, getTodoById)
router.post("/todo", verifyJWT, createTodo)
router.delete("/deletetodo/:id", verifyJWT,  deleteTodoById)
router.patch("/updatetodo/:id", verifyJWT, validateTodoSchemaPatch(updateTodoSchema), updateTodoById)

export {
    router
}