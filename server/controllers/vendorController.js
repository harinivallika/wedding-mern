const { validationResult } = require("express-validator");
const Vendor = require("../models/Vendor");

async function listVendors(req, res) {
  const { q, category, location, minPrice, maxPrice, availability } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (location) filter.location = new RegExp(location, "i");
  if (availability === "true") filter.availability = true;
  if (availability === "false") filter.availability = false;

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  if (q) {
    filter.$or = [
      { name: new RegExp(q, "i") },
      { description: new RegExp(q, "i") },
      { category: new RegExp(q, "i") },
      { location: new RegExp(q, "i") },
    ];
  }

  const vendors = await Vendor.find(filter).sort({ createdAt: -1 });
  return res.json(vendors);
}

async function getVendor(req, res) {
  const vendor = await Vendor.findById(req.params.id);
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  return res.json(vendor);
}

async function createVendor(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const payload = {
    ...req.body,
    createdBy: req.user.id,
  };

  const vendor = await Vendor.create(payload);
  return res.status(201).json(vendor);
}

async function updateVendor(req, res) {
  const vendor = await Vendor.findById(req.params.id);
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  if (vendor.createdBy.toString() !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  const updated = await Vendor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  return res.json(updated);
}

async function deleteVendor(req, res) {
  const vendor = await Vendor.findById(req.params.id);
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  if (vendor.createdBy.toString() !== req.user.id) {
    return res.status(403).json({ message: "Forbidden" });
  }

  await vendor.deleteOne();
  return res.json({ message: "Vendor deleted" });
}

module.exports = { listVendors, getVendor, createVendor, updateVendor, deleteVendor };

