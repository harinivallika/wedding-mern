const express = require("express");
const { body } = require("express-validator");

const { register, login } = require("../controllers/authController");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be 6+ chars"),
    body("role").optional().isIn(["user", "vendor"]).withMessage("Role must be user or vendor"),
  ],
  register
);

router.post(
  "/login",
  [body("email").isEmail().withMessage("Valid email required"), body("password").notEmpty()],
  login
);

module.exports = router;

