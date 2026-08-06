const Account = require("../models/Account");
const Transaction = require("../models/Transaction");
const { TransactionLinkedList } = require("../utils/dsa/LinkedList");
const { mergeSort } = require("../utils/dsa/sort");
const { binarySearchByTimestamp } = require("../utils/dsa/search");

// GET /api/transactions?sortBy=amount|date&order=asc|desc&onOrAfter=<ISO date>
// The ledger is fetched from MongoDB, then rebuilt as a linked list to
// demonstrate node-based traversal, optionally merge-sorted, and
// optionally binary-searched by date.
async function listTransactions(req, res) {
  const account = await Account.findOne({ user: req.user._id });
  if (!account) return res.status(404).json({ message: "Account not found" });

  const docs = await Transaction.find({ account: account._id }).sort({ createdAt: -1 }).lean();

  // Rebuild as a linked list (newest-first) then flatten back to an array
  const ledger = TransactionLinkedList.fromArray(docs);
  let transactions = ledger.toArray();

  const { sortBy, order = "desc", onOrAfter } = req.query;

  if (sortBy === "amount") {
    transactions = mergeSort(transactions, (a, b) =>
      order === "asc" ? a.amount - b.amount : b.amount - a.amount
    );
  } else if (sortBy === "date") {
    transactions = mergeSort(transactions, (a, b) => {
      const diff = new Date(a.createdAt) - new Date(b.createdAt);
      return order === "asc" ? diff : -diff;
    });
  }

  let cutoffIndex = null;
  if (onOrAfter) {
    // Binary search expects ascending-by-time input
    const ascending = mergeSort(transactions, (a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    cutoffIndex = binarySearchByTimestamp(ascending, new Date(onOrAfter).getTime());
  }

  return res.json({
    count: transactions.length,
    transactions,
    ...(cutoffIndex !== null ? { firstIndexOnOrAfter: cutoffIndex } : {}),
  });
}

// GET /api/transactions/:id
async function getTransaction(req, res) {
  const account = await Account.findOne({ user: req.user._id });
  if (!account) return res.status(404).json({ message: "Account not found" });

  const docs = await Transaction.find({ account: account._id }).sort({ createdAt: -1 }).lean();
  const ledger = TransactionLinkedList.fromArray(docs);
  const found = ledger.find((t) => String(t._id) === req.params.id);

  if (!found) return res.status(404).json({ message: "Transaction not found" });
  return res.json({ transaction: found });
}

module.exports = { listTransactions, getTransaction };
