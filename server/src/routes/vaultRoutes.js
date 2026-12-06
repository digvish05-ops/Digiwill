
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createVaultItem,
  getVaultItems,
  deleteVaultItem,
} = require("../controllers/vaultController");

router.use(protect);

router.get("/", getVaultItems);
router.post("/", createVaultItem);
router.delete("/:id", deleteVaultItem);

module.exports = router;
