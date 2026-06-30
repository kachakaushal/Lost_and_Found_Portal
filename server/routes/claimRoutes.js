const express = require("express");
const router = express.Router();
const {
  createClaim,
  getItemClaims,
  updateClaimStatus,
  getUserClaims,
} = require("../controllers/claimController");
const { protect } = require("../middleware/auth");

router.post("/", protect, createClaim);
router.get("/my-claims", protect, getUserClaims);
router.get("/item/:itemId", protect, getItemClaims);
router.put("/:id", protect, updateClaimStatus);

module.exports = router;
