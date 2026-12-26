import { z } from "zod";
import {PRIORITY } from "./constant.js"

// Define karein ki PATCH mein kya aa sakta hai
const updateTodoSchema = z.object({
  title: z.string().min(3).max(100).optional(),
  description: z.string().min(3).max(500).optional(),
  isComplete: z.boolean().optional(),
  priority:  z.enum(PRIORITY, {
    errorMap: () => ({ message: "Invalid priority selected" }) // Custom error message (optional)
  }).optional(),
}).strict(); // .strict() ensures koi faltu field (jaise role: "admin") na bhej sake


const validateTodoSchemaPatch = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  
  if (!result.success) {
    return res.status(400).json({ 
      message: "Invalid data", 
      errors: result.error.format() 
    });
  }
  
  // Sirf validated aur safe data hi aage controller mein jayega
  req.validatedData = result.data; 
  next();
};

export {
    validateTodoSchemaPatch,
    updateTodoSchema
}