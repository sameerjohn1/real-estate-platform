import User from "../models/user.model.js";
import Property from "../models/property.model.js";
import Inquiry from "../models/inquiry.model.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch contacts" });
  }
};

export const blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    user.isBlocked = !user.isBlocked;
    await user.save();

    res.json({
      success: true,
      message: user.isBlocked ? "User Blocked" : "User unblocked",
      isBlocked: user.isBlocked,
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch contacts" });
  }
};
