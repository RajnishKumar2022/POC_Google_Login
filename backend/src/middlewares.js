import "dotenv/config";
import jwt from "jsonwebtoken";
import { User } from "./user.model.js"; // Adjust to your User model path

const verifyJWT = async (req, res, next) => {
  try {
    // 1. Read the Authorization header
    const authHeader = req.headers.authorization || req.header("Authorization");

    // 2. Check if the header exists and starts with "Bearer "
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No Bearer token provided",
      });
    }

    // 3. Extract the token (remove "Bearer " from the start)
    const token = authHeader.split(" ")[1];

    // 4. Verify the token using your secret key
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // 5. (Optional but recommended) Fetch user from DB and exclude password
    const user = await User.findById(decoded._id).select(
      "-password -refreshToken",
    );
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Invalid token user",
      });
    }

    // 6. Attach user to the request object and continue
    req.user = user;
    next();
  } catch (error) {
    // Handles expired tokens (TokenExpiredError) or tampered tokens (JsonWebTokenError)
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

export const verifyJWTCookies = async (req, res, next) => {
  try {
    // 1. Grab token from req.cookies (or fallback to Bearer header)
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: No token provided",
      });
    }

    // 2. Verify token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // 3. Find user and attach to request
    const user = await User.findById(decoded._id).select("-password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Invalid token",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: Invalid or expired token",
    });
  }
};

export { verifyJWT };
