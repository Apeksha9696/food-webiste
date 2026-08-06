const Banker = require("../models/Banker");
const generateBankerToken = require("../utils/generateBankerToken");
const { isValidEmail } = require("../utils/validators");

// POST /api/banker/register
// One-time signup: the banker provides their real name, a work email and a
// password. On success we mint a unique bankerId (issued by the bank) and
// store the banker in MongoDB. From then on, they log in with fullName +
// bankerId instead of email/password — see loginWithId below.
async function registerBanker(req, res) {
  try {
    const { fullName, email, password, branch, designation } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "fullName, email and password are required" });
    }
    if (!isValidEmail(email)) {
      return res.status(400).json({ message: "Enter a valid email address, e.g. name@gmail.com" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existing = await Banker.findOne({ email: email.trim().toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "A banker account with this email already exists" });
    }

    const bankerId = await Banker.generateUniqueBankerId();

    const banker = await Banker.create({
      fullName,
      email,
      password,
      bankerId,
      branch,
      designation,
    });

    const token = generateBankerToken(banker._id);
    return res.status(201).json({
      token,
      banker: banker.toSafeObject(),
      message: `Your banker ID is ${bankerId}. Save it securely — from now on you'll sign in with your name and this ID.`,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

// POST /api/banker/login-credentials  { email, password }
// Optional fallback for the very first login right after registration, in
// case the banker doesn't have their ID handy yet.
async function loginWithCredentials(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }
    const banker = await Banker.findOne({ email: email.trim().toLowerCase() });
    if (!banker || !banker.active) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isMatch = await banker.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    const token = generateBankerToken(banker._id);
    return res.json({ token, banker: banker.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

// POST /api/banker/login  { fullName, bankerId }
// The standard, everyday banker login: the name and unique ID the bank
// issued at registration — no password re-entry.
async function loginWithId(req, res) {
  try {
    const { fullName, bankerId } = req.body;
    if (!fullName || !bankerId) {
      return res.status(400).json({ message: "fullName and bankerId are required" });
    }

    const banker = await Banker.findOne({
      bankerId: bankerId.trim().toUpperCase(),
      fullName: { $regex: `^${fullName.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
    });

    if (!banker || !banker.active) {
      return res.status(401).json({ message: "No banker found matching that name and ID" });
    }

    const token = generateBankerToken(banker._id);
    return res.json({ token, banker: banker.toSafeObject() });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

// GET /api/banker/me
async function getMe(req, res) {
  return res.json({ banker: req.banker });
}

module.exports = { registerBanker, loginWithCredentials, loginWithId, getMe };
