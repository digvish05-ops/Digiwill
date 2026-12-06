const Nominee = require("../models/Nominee");

const addNominee = async (req, res) => {
  try {
    const { name, email, relationship } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 100
    ) {
      return res.status(400).json({ message: "Enter a valid nominee name." });
    }

    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }

    if (
      typeof relationship !== "string" ||
      !relationship.trim() ||
      relationship.trim().length > 50
    ) {
      return res.status(400).json({ message: "Enter a valid relationship." });
    }

    const nominee = await Nominee.create({
      owner: req.user._id,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      relationship: relationship.trim(),
    });

    return res.status(201).json({
      message: "Nominee added successfully.",
      nominee,
    });
  } catch (error) {
    console.error("Add nominee error:", error.message);
    return res.status(500).json({ message: "Could not add nominee." });
  }
};

const getNominees = async (req, res) => {
  try {
    const nominees = await Nominee.find({ owner: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({ nominees });
  } catch (error) {
    console.error("Get nominees error:", error.message);
    return res.status(500).json({ message: "Could not load nominees." });
  }
};

const deleteNominee = async (req, res) => {
  try {
    const nominee = await Nominee.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!nominee) {
      return res.status(404).json({ message: "Nominee not found." });
    }

    return res.status(200).json({ message: "Nominee deleted successfully." });
  } catch (error) {
    return res.status(400).json({ message: "Invalid nominee ID." });
  }
};

module.exports = { addNominee, getNominees, deleteNominee };
