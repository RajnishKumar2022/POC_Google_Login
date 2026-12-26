import { Todo } from "./todo.model.js";

async function createTodo(req, res) {
  try {
    const { title, description } = req.body;

    if (!title?.trim() || !description?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and Description are required",
      });
    }

    const todo = await Todo.create({
      title,
      description,
    });

    return res.status(200).json({
      success: true,
      message: "Todo created successful",
      todo
    });
  } catch (error) {
    console.error("Todo Creation Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while creating todo",
    });
  }
}

async function deleteTodoById(req, res) {
  try {
  } catch (error) {}
}

async function updateTodoById(params) {
  try {
  } catch (error) {}
}

async function getAllTodos(req, res) {
  try {
  } catch (error) {}
}

async function getTodoById(req, res) {
  try {
  } catch (error) {}
}

export { createTodo, deleteTodoById, getAllTodos, getTodoById, updateTodoById };
