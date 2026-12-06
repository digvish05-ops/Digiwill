const mongoose = require("mongoose");

const checkInSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    intervalDays: {
      type: Number,
      enum: [7, 15, 30, 60],
      default: 30,
      required: true,
    },
    lastCheckIn: {
      type: Date,
      default: Date.now,
      required: true,
    },
    nextDue: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CheckIn", checkInSchema);
