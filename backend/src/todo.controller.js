import { success } from "zod";
import { Todo } from "./todo.model.js";
import mongoose from "mongoose";

async function createTodo(req, res) {
  try {
    const { title, description } = req.body;

    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      !title?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and Description are required",
      });
    }

    const todo = await Todo.create({
      title: title.trim(),
      description: description.trim(),
      user: req.user._id, // Links the todo to the logged-in user
    });

    return res.status(201).json({
      success: true,
      message: "Todo created successful",
      todo,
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
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Id is incorrect or misssing",
      });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }
    const deletedTodo = await Todo.findOneAndDelete({
      id,
      user: req.user._id, // Ensures the logged-in user owns this todo
    });

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      deletedTodo,
    });
  } catch (error) {
    console.error("Todo Deletion Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while deleting todo",
    });
  }
}

async function updateTodoById(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Id is incorrect or misssing",
      });
    }
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { $set: req.validatedData },
      { new: true, runValidators: true },
    );

    res.status(200).json({ user: updatedTodo });
  } catch (error) {
    console.error("Todo Updation Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while Updating todo",
    });
  }
}

async function getAllTodos(req, res) {
  try {
    // Filter by user if your schema tracks ownership; otherwise use Todo.find({})
    const todos = await Todo.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      message:
        todos.length === 0
          ? "No todos found"
          : "Successfully fetched all todos",
      count: todos.length,
      todos,
    });
  } catch (error) {
    console.error("Todo Fetching Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching todos",
    });
  }
}

async function getTodoById(req, res) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Id is incorrect or misssing",
      });
    }
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid todo ID format",
      });
    }

    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Successfully fetched todo",
      todo: todo,
    });
  } catch (error) {
    console.error("Todo Fetching Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching todo by ID..",
    });
  }
}

export { createTodo, deleteTodoById, getAllTodos, getTodoById, updateTodoById };
