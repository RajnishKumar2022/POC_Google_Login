import { success } from "zod";
import { User } from "./user.model.js";

async function registerUser(req, res) {
  try {
    const { fullname, email, password } = req.body;

    // 1. Use 400 Bad Request for missing fields (and .trim() to block whitespace-only strings)
    if (!fullname?.trim() || !email?.trim() || !password?.trim()) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Normalize email before checking so "Test@mail.com" and "test@mail.com" match
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });

    // 2. Use 409 Conflict for duplicate email
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already registered! Please try with a different email",
      });
    }

    // 3. Create the user (pre-save hook hashes the password)
    const user = await User.create({
      fullname: fullname.trim(),
      email: normalizedEmail,
      password,
    });

    // 4. Generate tokens directly on the created user instance
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    // 5. Save refreshToken without an extra findById() call
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    // 6. Strip sensitive fields before sending user data to the client
    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.refreshToken;

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict", // Protects against CSRF attacks
    };

    return res
      .status(201)
      .cookie("accessToken", accessToken, cookieOptions)
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json({
        success: true,
        message: "User registered and logged in successfully",
        user: userResponse,
        accessToken, // Optional if relying purely on httpOnly cookies
      });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while registering user",
    });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    // 1. Use 400 Bad Request for missing fields (and .trim() to block whitespace-only strings)
    if (!email?.trim() || !password?.trim()) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Normalize email before checking so "Test@mail.com" and "test@mail.com" match
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail }).select(
      "+password",
    );

    // 2. Use 409 Conflict for duplicate email
    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Email or password doesn't exists",
      });
    }

    const isPasswordMatch = await existingUser.isPasswordCorrect(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Email or Password incorrect.",
      });
    }

    // 4. Generate tokens directly on the created user instance
    const accessToken = existingUser.generateAccessToken();
    const refreshToken = existingUser.generateRefreshToken();

    // 5. Save refreshToken without an extra findById() call
    existingUser.refreshToken = refreshToken;
    await existingUser.save({ validateBeforeSave: false });

    // 6. Strip sensitive fields before sending user data to the client
    const userResponse = existingUser.toObject();
    delete userResponse.password;
    // delete userResponse.refreshToken;

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict", // Protects against CSRF attacks
    };

    return res
      .status(201)
      .cookie("accessToken", accessToken, cookieOptions)
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json({
        success: true,
        message: "User registered and logged in successfully",
        user: userResponse,
        accessToken, // Optional if relying purely on httpOnly cookies
      });
  } catch (error) {
    console.error("LogIn Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while signin user",
    });
  }
}

async function getMe(req, res) {
  try {
    const user = req?.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Please login",
      });
    }

    return res.status(200).json({
      success: true,
      message: "All About User",
      user: user,
    });
  } catch (error) {
    console.error("User profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching user's data.",
    });
  }
}

async function logOut(req, res) {
  try {
    const user = req?.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Please login",
      });
    }

    await User.findByIdAndUpdate(
      user._id,
      { $unset: { refreshToken: 1 } },
      { new: true },
    );

     const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    };

     return res
      .status(200)
      .clearCookie("accessToken", cookieOptions)
      .clearCookie("refreshToken", cookieOptions)
      .json({
        success: true,
        message: "User logged out successfully",
      });
  } catch (error) {
    console.error("User logged out error: ", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching logging out user.",
    });
  }
}

async function forgotPassword(params) {
  try {
  } catch (error) {}
}

async function changePassword(params) {
  try {
  } catch (error) {}
}

export {
  registerUser,
  loginUser,
  getMe,
  logOut,
  forgotPassword,
  changePassword,
};
