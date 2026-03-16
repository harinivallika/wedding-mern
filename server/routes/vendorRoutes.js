const express = require("express");
const { body } = require("express-validator");

const {
  listVendors,
  getVendor,
  createVendor,
  updateVendor,
  deleteVendor,
} = require("../controllers/vendorController");

const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router.get("/", listVendors);
router.get("/:id", getVendor);

router.post(
  "/",
  requireAuth,
  requireRole("vendor"),
  [
    body("name").trim().notEmpty(),
    body("category").isIn(["Venues", "Photographers", "Catering", "Decorators", "Makeup Artists"]),
    body("price").isNumeric(),
    body("location").trim().notEmpty(),
    body("description").trim().notEmpty(),
    body("images").optional().isArray(),
    body("availability").optional().isBoolean(),
  ],
  createVendor
);

router.put("/:id", requireAuth, requireRole("vendor"), updateVendor);
router.delete("/:id", requireAuth, requireRole("vendor"), deleteVendor);

module.exports = router;

