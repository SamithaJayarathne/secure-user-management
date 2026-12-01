import mongoose from "mongoose";
import User from "../models/User.js";

export const getMyProfile = (req, res) => {

    return res.status(200).json({
        success: true,
        message: "Profile accessed successfully",
        user: {
            id: req.user.userId,
            role: req.user.role
        }
    });

};

export const getAllUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");


        return res.status(200).json({
            success: true,
            count: users.length,
            users
        });

    } catch (error) {
        console.error("Get All Users Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }

};

export const getUserById = async (req, res) => {

    try {

        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        if (req.user.role !== "ADMIN" && req.user.userId !== id) {
            return res.status(403).json({
                success: false,
                message: "You can only access your own profile"
            });
        }

        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt
            }
        });

    } catch (error) {
        console.error("Get User By ID Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }

};

export const updateMyProfile = async (req, res) => {

    try {

        const { name, email } = req.body;

        if (name === undefined && email === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide name or email to update"
            });
        }

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        if (name !== undefined) {
            user.name = name;
        }
        if (email !== undefined) {
            user.email = email;
        }

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        console.error("Update Profile Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }

};

export const deleteMyAccount = async (req, res) => {
  try {
    // Get the logged-in user's ID
    const userId = req.user.userId;

    // Find and delete the user
    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Clear the authentication cookie
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/"
    });

    return res.status(200).json({
      success: true,
      message: "Account deleted successfully"
    });

  } catch (error) {
    console.error("Delete Account Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};