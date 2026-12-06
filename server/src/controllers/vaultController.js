
const VaultItem = require("../models/VaultItem");
const { encrypt, decrypt } = require("../utils/encryption");

const allowedCategories = [
  "bank",
  "insurance",
  "loan",
  "property",
  "digital-account",
  "personal",
  "other",
];

const formatItem = (item) => ({
  id: item._id,
  title: item.title,
  category: item.category,
  data: decrypt(item.encryptedData),
  createdAt: item.createdAt,
  updatedAt: item.updatedAt,
});

// Create a vault item
const createVaultItem = async (req, res) => {
  try {
    const { title, category, data } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.trim().length > 100
    ) {
      return res.status(400).json({ message: "Enter a valid title." });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({ message: "Invalid category." });
    }

    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      Object.keys(data).length === 0
    ) {
      return res.status(400).json({ message: "Enter vault information." });
    }

    if (JSON.stringify(data).length > 20000) {
      return res.status(400).json({ message: "Vault information is too large." });
    }

    const item = await VaultItem.create({
      owner: req.user._id,
      title: title.trim(),
      category,
      encryptedData: encrypt(data),
    });

    return res.status(201).json({
      message: "Vault item encrypted and saved.",
      item: formatItem(item),
    });
  } catch (error) {
    console.error("Create vault item error:", error.message);
    return res.status(500).json({ message: "Could not save vault item." });
  }
};

// Get the logged-in user's vault items
const getVaultItems = async (req, res) => {
  try {
    const items = await VaultItem.find({ owner: req.user._id })
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      items: items.map(formatItem),
    });
  } catch (error) {
    console.error("Get vault items error:", error.message);
    return res.status(500).json({ message: "Could not load vault items." });
  }
};

// Delete a vault item belonging to the logged-in user
const deleteVaultItem = async (req, res) => {
  try {
    const item = await VaultItem.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!item) {
      return res.status(404).json({ message: "Vault item not found." });
    }

    return res.status(200).json({ message: "Vault item deleted." });
  } catch (error) {
    return res.status(400).json({ message: "Invalid vault item ID." });
  }
};

module.exports = {
  createVaultItem,
  getVaultItems,
  deleteVaultItem,
};
