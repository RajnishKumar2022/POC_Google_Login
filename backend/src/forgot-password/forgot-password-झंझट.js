// firstly 

import crypto from "crypto";

// Apne userSchema mein ye 2 fields add karein:
// forgotPasswordToken: { type: String },
// forgotPasswordExpiry: { type: Date },

userSchema.methods.generateTemporaryToken = function () {
  // 1. User ko email mein bhejne ke liye plain token
  const unHashedToken = crypto.randomBytes(20).toString("hex");

  // 2. Database mein store karne ke liye hashed token (security ke liye)
  const hashedToken = crypto
    .createHash("sha256")
    .update(unHashedToken)
    .digest("hex");

  // 3. 15 minute ki expiry
  const tokenExpiry = Date.now() + 15 * 60 * 1000;

  return { unHashedToken, hashedToken, tokenExpiry };
};


// secondly email configuration

async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    // Optional chaining (?.) lagayein taaki email undefined hone par crash na ho
    if (!email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Email address is required.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    // Security Tip: User na milne par bhi 200 OK generic message bhejna best practice hai
    // taaki attackers email enumeration na kar sakein
    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If an account with that email exists, a password reset link has been sent.",
      });
    }

    // 1. Temporary reset token generate karein aur DB mein save karein
    const { unHashedToken, hashedToken, tokenExpiry } = user.generateTemporaryToken();

    user.forgotPasswordToken = hashedToken;
    user.forgotPasswordExpiry = tokenExpiry;
    await user.save({ validateBeforeSave: false });

    // 2. Frontend Reset Page ka URL banayein
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${unHashedToken}`;

    // 3. Nodemailer se email bhejein (apne existing mail transporter function ko call karein)
    try {
      await sendEmail({
        email: user.email,
        subject: "Password Reset Request",
        message: `Click the link below to reset your password (valid for 15 minutes):\n\n${resetUrl}`,
      });
    } catch (mailError) {
      // Agar email fail ho jaye toh DB se token saaf kar dein
      user.forgotPasswordToken = undefined;
      user.forgotPasswordExpiry = undefined;
      await user.save({ validateBeforeSave: false });

      return res.status(500).json({
        success: false,
        message: "Failed to send password reset email. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "If an account with that email exists, a password reset link has been sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while processing forgot password request.",
    });
  }
}


// thirdly

async function resetPassword(req, res) {
  try {
    const { token } = req.params;
    const { newPassword, confirmPassword } = req.body;

    if (!newPassword?.trim() || !confirmPassword?.trim()) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password are required.",
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match.",
      });
    }

    // 1. URL se mile token ko hash karein taaki DB wale hashed token se match kar sakein
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    // 2. Valid aur non-expired token wala user dhundhein
    const user = await User.findOne({
      forgotPasswordToken: hashedToken,
      forgotPasswordExpiry: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Reset token is invalid or has expired.",
      });
    }

    // 3. Naya password set karein (pre("save") hook automatic hash kar dega)
    user.password = newPassword;
    user.forgotPasswordToken = undefined;
    user.forgotPasswordExpiry = undefined;

    // 4. Naye login tokens generate karein
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;

    await user.save();

    const userResponse = user.toObject();
    delete userResponse.password;
    delete userResponse.refreshToken;

    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    };

    return res
      .status(200)
      .cookie("accessToken", accessToken, cookieOptions)
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json({
        success: true,
        message: "Password reset and logged in successfully.",
        user: userResponse,
        accessToken,
      });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while resetting password.",
    });
  }
}
