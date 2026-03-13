const Gallery = require("../models/Gallery");

// @desc    Get all gallery items
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res) => {
  try {
    const { category, isFeatured } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;
    if (isFeatured !== undefined) filter.isFeatured = isFeatured === "true";

    const gallery = await Gallery.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: gallery.length, data: gallery });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single gallery item
// @route   GET /api/gallery/:id
// @access  Public
const getGalleryById = async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload gallery image
// @route   POST /api/gallery
// @access  Private (Admin)
const createGalleryItem = async (req, res) => {
  try {
    if (req.file) {
      req.body.imageUrl = `/uploads/${req.file.filename}`;
    }
    if (!req.body.imageUrl) {
      return res.status(400).json({ success: false, message: "Image is required" });
    }

    const item = await Gallery.create(req.body);
    res.status(201).json({ success: true, message: "Gallery item added", data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update gallery item
// @route   PUT /api/gallery/:id
// @access  Private (Admin)
const updateGalleryItem = async (req, res) => {
  try {
    if (req.file) req.body.imageUrl = `/uploads/${req.file.filename}`;
    const item = await Gallery.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }
    res.status(200).json({ success: true, message: "Gallery item updated", data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete gallery item
// @route   DELETE /api/gallery/:id
// @access  Private (Admin)
const deleteGalleryItem = async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }
    res.status(200).json({ success: true, message: "Gallery item deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getGallery, getGalleryById, createGalleryItem, updateGalleryItem, deleteGalleryItem };
