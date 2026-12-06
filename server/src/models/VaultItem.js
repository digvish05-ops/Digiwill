
const mongoose = require("mongoose");

const vaultItemSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "bank",
        "insurance",
        "loan",
        "property",
        "digital-account",
        "personal",
        "other",
      ],
    },
    encryptedData: {
      iv: { type: String, required: true },
      content: { type: String, required: true },
      authTag: { type: String, required: true },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VaultItem", vaultItemSchema);
