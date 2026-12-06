const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getCheckInStatus,
  confirmCheckIn,
  updateCheckInInterval,
} = require("../controllers/checkInController");

router.use(protect);

router.get("/", getCheckInStatus);
router.post("/confirm", confirmCheckIn);
router.patch("/interval", updateCheckInInterval);

module.exports = router;
