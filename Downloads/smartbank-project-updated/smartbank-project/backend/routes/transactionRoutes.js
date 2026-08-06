const express = require("express");
const { listTransactions, getTransaction } = require("../controllers/transactionController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.use(protect);
router.get("/", listTransactions);
router.get("/:id", getTransaction);

module.exports = router;
