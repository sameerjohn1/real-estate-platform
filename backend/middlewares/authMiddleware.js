import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized, no token" });
    }

    // case-insensitive "Bearer" and tolerant of extra whitespace
    const [scheme, token] = authHeader.trim().split(/\s+/);

    if (!token || scheme.toLowerCase() !== "bearer") {
      return res.status(401).json({
        success: false,
        message: "Not authorized, token must be in 'Bearer <token>' format",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res
        .status(401)
        .json({ success: false, message: "Not authorized, user not found" });
    }

    if (req.user.isBlocked) {
      return res
        .status(403)
        .json({ success: false, message: "User is blocked" });
    }

    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Not authorized, token failed" });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message:
          "Access Denied. You do not have permission to perform this action.",
      });
    }
    next();
  };
};
