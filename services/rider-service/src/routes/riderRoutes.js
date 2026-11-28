const express = require("express");

const {
  getRiders,
  getRiderById,
  updateStatus
} = require("../controllers/riderController");

const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", getRiders);
router.patch("/status", auth, updateStatus);
router.get("/:id", getRiderById);

module.exports = router;
