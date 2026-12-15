import express from "express";
import Chat from "../models/chat.model.js";
import { protect } from "../middlewares/authMiddleware.js";

const chatRouter = express.Router();

chatRouter.use(protect);

chatRouter.post("/start", async (req, res) => {
  try {
    const { propertyId, sellerId, buyerId: providerBuyerId } = req.body;
    let buyerId, finalSellerId;
    if (req.user.role === "seller") {
      buyerId = providerBuyerId;
      finalSellerId = req.user._id;
    } else {
      buyerId = req.user._id;
      finalSellerId = sellerId;
    }

    if (!buyerId || !finalSellerId) {
      return res.status(400).json({
        message: "Missing buyer or seller id",
      });
    }

    // check for an existing chat or not
    const chat = await Chat.findOne({
      buyer: buyerId,
      seller: finalSellerId,
    });

    if (!chat) {
      chat = await Chat.create({
        property: propertyId,
        buyer: buyerId,
        seller: finalSellerId,
        messages: [],
      });
    }

    chat = await Chat.findById(chat._id)
      .populate("buyer", "name email profilePic")
      .populate("seller", "name email profilePic")
      .populate("property", "title price images");

    res.json(chat);
  } catch (err) {
    res.status(500).json({
      message: "Error creating chat or getting previous one",
      error: err.message,
    });
  }
});
