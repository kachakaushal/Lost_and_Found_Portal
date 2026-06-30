const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide item title"],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, "Please provide item description"],
      maxlength: 1000,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Electronics",
        "Documents",
        "Keys",
        "Wallet",
        "Clothing",
        "Accessories",
        "Books",
        "Bags",
        "Sports",
        "Others",
      ],
    },
    type: {
      type: String,
      required: true,
      enum: ["lost", "found"],
    },
    status: {
      type: String,
      enum: ["active", "claimed", "resolved"],
      default: "active",
    },
    location: {
      type: String,
      required: [true, "Please provide location"],
    },
    date: {
      type: Date,
      required: [true, "Please provide the date"],
      default: Date.now,
    },
    image: {
      type: String,
      default: "",
    },
    contactInfo: {
      type: String,
      default: "",
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Text index for search
itemSchema.index({ title: "text", description: "text", location: "text" });

module.exports = mongoose.model("Item", itemSchema);
