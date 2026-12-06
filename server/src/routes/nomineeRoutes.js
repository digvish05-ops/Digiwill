const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  addNominee,
  getNominees,
  deleteNominee,
} = require("../controllers/nomineeController");

router.use(protect);

router.get("/", getNominees);
router.post("/", addNominee);
router.delete("/:id", deleteNominee);

module.exports = router;
