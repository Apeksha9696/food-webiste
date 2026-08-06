const express = require("express");
const { registerBanker, loginWithCredentials, loginWithId, getMe } = require("../controllers/bankerController");
const { loanQueue, updateLoanStatus } = require("../controllers/loanController");
const { bankerProtect } = require("../middleware/bankerAuth");

const router = express.Router();

router.post("/register", registerBanker);
router.post("/login", loginWithId);
router.post("/login-credentials", loginWithCredentials);
router.get("/me", bankerProtect, getMe);

// Loan requests submitted by customers reach the banker here — same
// priority-queue ranking the admin desk uses, and the same approve/reject
// action, just gated behind banker auth instead of admin auth.
router.get("/loans/queue", bankerProtect, loanQueue);
router.patch("/loans/:id/status", bankerProtect, updateLoanStatus);

module.exports = router;
